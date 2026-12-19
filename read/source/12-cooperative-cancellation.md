# Cooperative Cancellation: Giving Threads an Exit Plan

A user opens a huge photo collection and starts generating thumbnails. Halfway through, they close the tab. The background thread should stop preparing images that nobody will see. It should not be abruptly killed halfway through manipulating a data structure, and it should not remain asleep forever waiting for another image.

That simple scenario exposes a difficult design question: how does the owner of asynchronous work communicate that the work is no longer wanted?

C++20 introduces `std::jthread`, `std::stop_source`, `std::stop_token`, and `std::stop_callback` to help answer it. Think of a stop request as a polite, durable communication channel, not as a switch that terminates a running thread.

## Why an ordinary thread isn't enough

A regular `std::thread` must be joined or detached before its destructor runs. Destroying a joinable ordinary thread calls `std::terminate`. Detachment avoids that destructor problem but makes ownership and data lifetime much harder to reason about.

`std::jthread` gives us a more useful default. If it still owns a running or otherwise joinable thread when destroyed, its destructor requests stop and joins. If the thread function accepts a `std::stop_token` as the appropriate first argument, the new thread receives a token associated with the jthread's stop state.

This does not make its destructor instant. Joining waits for the thread to finish, and a thread that ignores stop requests, blocks in an uninterruptible operation, or deadlocks can still keep the destructor waiting.

## Stop source, token, and callback

```text
Owner:    request_stop()
                 |
                 v
          Shared stop state
             /          \
Worker: stop_token    optional callback
```

A stop source lets code request cancellation. A stop token gives other code the ability to observe that request, while a callback can arrange for a defined action when the request appears. A stop state's requested flag is sticky: once requested, it doesn't reset. New work needs a new stop state.

Cancellation is **cooperative** because the worker decides where to observe and respond to the request. For a CPU-bound task, that might be between images or between chunks of a calculation. For an idle worker, it may be in an interruptible wait.

Callbacks are not general-purpose background threads. A callback can execute synchronously during a request or registration, so avoid actions that might block indefinitely or acquire a mutex already held by the requester. Use small, carefully defined callbacks when necessary.

## Waiting with a stop token

An ordinary `std::condition_variable` doesn't have a stop-token-aware wait overload. C++20 provides such an overload in `std::condition_variable_any`. It makes a potentially idle worker responsive to cancellation even if the awaited condition never becomes true.

This thumbnail-queue example demonstrates a worker waiting with no pending work, receiving a cancellation request, and exiting. A promise acknowledges that it has reached a known point; we don't use a guessed sleep duration to simulate thread coordination.

```cpp
#include <condition_variable>
#include <future>
#include <iostream>
#include <mutex>
#include <thread>

int main() {
    std::mutex mutex;
    std::condition_variable_any ready;
    bool image_queued = false;
    std::promise<void> entered;
    auto entered_future = entered.get_future();

    std::jthread thumbnail_worker([&](std::stop_token stop) {
        std::unique_lock lock(mutex);
        entered.set_value();

        const bool has_image = ready.wait(lock, stop, [&] {
            return image_queued;
        });

        if (!has_image || stop.stop_requested()) {
            std::cout << "thumbnail work cancelled\n";
            return;
        }
        std::cout << "thumbnail ready to process\n";
    });

    entered_future.wait();
    thumbnail_worker.request_stop();
    thumbnail_worker.join();
    std::cout << "window can close\n";
}
```

Compile with `g++ -std=c++20 -Wall -Wextra -pthread cancel.cpp -o cancel`.

Expected output:

```text
thumbnail work cancelled
window can close
```

The order is guaranteed by the join. A request that happens just before the worker actually enters the blocking wait is also safe: the token's state persists and the interruptible wait can observe it. That characteristic matters much more than precisely predicting when either thread is scheduled.

The stop-aware overload returns the result of its predicate when it finishes, rather than simply returning a flag that means cancellation happened. The predicate and request can both be true, so deciding which takes precedence remains an application policy. Our example chooses cancellation when observed.

## Cancellation is not the same as closing a queue

Consider a background exporter with five pictures left. Closing its queue might mean: no more jobs are accepted, but finish the five remaining pictures. Cancelling the worker might instead mean: stop at the next allowed interruption point, even if pictures remain. These are different contracts.

If you use jthread's destructor as the only way to signal that production has finished, you may inadvertently cancel work you intended to drain. A clean design has an explicit close/drain operation and a distinct cancellation mechanism. You can call join directly after normal completion rather than allowing destruction to request a stop before the work has drained.

What if a worker has already started modifying a thumbnail when cancellation arrives? The code must decide whether finishing the current item or abandoning a temporary result is appropriate. Resource cleanup should still be automatic through RAII. Never publish a partially initialized object merely because cancellation interrupted processing.

## Ownership and edge cases

Keep the stop source, worker, synchronization primitives and shared state under an explicit ownership boundary. In a class, members are destroyed in reverse declaration order. A jthread that uses other members should stop and join before those members disappear. One standard pattern is to declare the worker after the state it accesses.

Don't confuse token checking with interruption of arbitrary operations. A general file read or platform call may not support cooperative cancellation. A stop-aware wait only controls its own waiting operation; design the rest of the application's exit path consciously.

## Retrieval prompts

1. Why can a jthread's destructor still block indefinitely, despite automatically requesting stop?
2. Why is the return value from a stop-aware condition-variable wait not itself a universal answer about whether cancellation won?

Try your answers first.

### Answers

1. The destructor joins. The worker must cooperate; a task stuck in an unrelated blocking operation or ignoring its token may never finish.
2. The return value expresses the predicate result. A stop request and a true predicate can coexist, so the application must choose a policy for that case.

## References

- Nicolai Josuttis and coauthors, [WG21 P0660R10: Stop Token and Joining Thread](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2019/p0660r10.pdf).
- Nicolai Josuttis, [C++20: The Complete Guide, stop-aware condition variable example](https://www.josuttis.com/cppstd20/code/lib/stopcv.cpp.html).
- [C++20 working draft: jthread](https://timsong-cpp.github.io/cppwp/n4861/thread.jthread.class).

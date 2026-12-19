# Condition Variables: Waiting for State, Not for Signals

Picture a desktop photo editor exporting a batch of images. One thread collects work, another applies filters, and a worker can go idle when no pictures are waiting. The worst design is to keep checking the empty queue millions of times a second. It makes an idle application noisy, wastes CPU, and competes with work that could actually finish.

A condition variable lets a thread sleep until a shared state may have changed. The important word is *may*. A notification isn't the data itself, and the condition variable does not remember a notification until someone needs it. Understanding that distinction fixes most of the confusion around this primitive.

## The three-part protocol

A shared condition requires three things:

- Shared state, such as a queue and a finished flag.
- A mutex protecting that state.
- A condition variable through which threads signal that the state might have changed.

The protected state is the source of truth. Every thread that checks or changes it needs to obey the same locking protocol.

A waiting thread checks its predicate under the mutex. If the predicate is false, waiting atomically releases the mutex and blocks. Another thread can acquire that mutex, change the state, then notify the waiter. Before returning, the waiting thread reacquires the mutex.

```text
Consumer                         Producer
lock mutex
queue is empty
wait: unlock + sleep
                                 lock mutex
                                 add item to queue
                                 unlock mutex
                                 notify one
wake + reacquire mutex
predicate true
remove item
unlock mutex
```

The mutex release is essential. If a sleeping consumer kept the mutex, the producer could never acquire it and fulfill the condition!

## A runnable example

The producer and consumer below use a simple queue. To make the shutdown finite, we don't just notify that data is available; we explicitly record that the producer is finished. Consumption can continue until every accepted item has been processed.

```cpp
#include <condition_variable>
#include <iostream>
#include <mutex>
#include <queue>
#include <thread>

int main() {
    std::mutex mutex;
    std::condition_variable changed;
    std::queue<int> jobs;
    bool finished = false;

    std::thread consumer([&] {
        for (;;) {
            int job;
            {
                std::unique_lock lock(mutex);
                changed.wait(lock, [&] {
                    return finished || !jobs.empty();
                });

                if (jobs.empty()) break;
                job = jobs.front();
                jobs.pop();
            }
            // Do work outside the critical section.
            std::cout << "processed " << job << '\n';
        }
    });

    for (int id : {10, 20, 30}) {
        {
            std::lock_guard lock(mutex);
            jobs.push(id);
        }
        changed.notify_one();
    }

    {
        std::lock_guard lock(mutex);
        finished = true;
    }
    changed.notify_all();
    consumer.join();
    std::cout << "all done\n";
}
```

Compile with `g++ -std=c++20 -Wall -Wextra -pthread condition.cpp -o condition`. The exact output is:

```text
processed 10
processed 20
processed 30
all done
```

Thread scheduling may vary, but the single consumer removes jobs from a FIFO and main prints its final message only after joining. Notice that there are no arbitrary sleeps to coordinate the threads. Synchronization is expressed directly in the program.

## Why use a predicate?

The overload of `wait` that accepts a predicate is equivalent in its essential logic to repeatedly checking the predicate and waiting while false. This protects against at least three realistic scenarios:

1. **Early notification.** The producer finishes before the consumer ever begins to wait. Under the lock, the consumer sees the state is already ready and therefore does not sleep.
2. **Spurious wakeup.** A wait can unblock even when the application has not deliberately notified it. Rechecking the predicate prevents incorrect work.
3. **Competing consumers.** A waiter wakes, but another worker acquires the mutex first and takes the last job. The newly awakened waiter must check the queue again.

In the example, the predicate includes both data availability and termination. If we only checked whether the queue contains an item, a finished producer and an empty queue would leave the consumer sleeping forever. If we checked only the finished flag, ordinary work would not be processed while the producer is still active.

The mutex is needed even though the predicate is a Boolean expression; its variables are shared objects. Using an atomic flag alone would not magically protect the queue or ensure safe composition with the condition-variable protocol.

## Notification and lifetime details

`std::unique_lock` is required for the ordinary `std::condition_variable` wait interface because it allows the library to release and reacquire ownership. `std::lock_guard` is a good simpler tool for the producer's short critical sections.

Calling `notify_one` after releasing the mutex is convenient: the woken consumer is not immediately forced to wait for the producer's lock. Notification can also happen while holding the lock, subject to the lifetime protocol of the objects. Neither choice establishes a guaranteed order of execution between the threads.

Work should generally happen after releasing the queue lock. Long processing under the mutex serializes producers and consumers unnecessarily. Conversely, never return a reference into queue storage after another thread may modify it; copy or move the value while protected.

The queue, mutex and condition variable must remain alive until all threads stop using them. Our call to `join()` makes that lifetime explicit. Later, you'll meet `std::jthread` and its cooperative cancellation interface.

## Retrieval prompts

1. A producer notifies a consumer before that consumer starts waiting. If the job remains in shared state, why should the consumer still make progress?
2. Why does the predicate include `finished || !jobs.empty()`, while the exit check only examines whether the queue is empty?

Pause and attempt both.

### Answers

1. The initial predicate check under the mutex observes the queued job, so the consumer never needs to sleep. The predicate remembers the state, not the notification.
2. Either work or shutdown can justify waking. An empty queue after a successful predicate means production has finished; a nonempty queue should still be drained, even after the producer is done.

## References

- [C++20 working draft, condition variables](https://timsong-cpp.github.io/cppwp/n4861/thread.condition.condvar), normative requirements for waits and predicates.
- [C++ Core Guidelines](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#cp42-dont-wait-without-a-condition), CP.42.
- Arthur O'Dwyer, [Back to Basics: Concurrency](https://www.youtube.com/watch?v=F6Ipn7gCOsY), CppCon 2020.

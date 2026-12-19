# Runtime Timing: Measuring When Work Actually Happens

You are building a desktop application with a status panel that refreshes ten times a second. A typical refresh takes a millisecond. Most updates look smooth, but every now and then the display freezes for a fraction of a second. What should you measure?

The answer depends on the behavior you care about. The duration of the refresh function is only one part of the puzzle. A refresh can be fast once it starts, but still begin late because the thread was waiting for CPU time or blocked by competing activity.

Timing work is about asking a precise question before opening a stopwatch.

## Duration, deadlines and jitter

A simple timeline separates the measurements:

```text
                 scheduled
                 start         actual start     finish
                    |                |              |
--------------------+----------------+--------------+-------> time
                    |<--lateness---->|<--work time->|
```

The *work duration* measures how much time elapsed while the function was running, including any time it was interrupted. The *start lateness* measures the difference between when a periodic task was supposed to run and when it actually began. In everyday systems programming, people may use the term *jitter* for variability of timing, but definitions differ. Always name the exact quantity you report.

For repeated desktop updates, we might also care whether the work finishes before the next scheduled update. A deadline miss is a defined event, not a feeling that the application is slow.

## Choose an appropriate clock

C++ provides two useful standard clocks in `<chrono>`. `std::chrono::system_clock` represents wall-clock time that can change when the system adjusts its clock. This makes it useful for timestamps shown to a user but inappropriate for measuring durations that must not go backwards.

`std::chrono::steady_clock` is monotonic. Its elapsed durations are suitable for comparing the times around a function call. Its resolution and scheduling precision depend on the implementation and platform; a fine clock resolution does not guarantee that the operating system can wake a thread at an equally fine interval.

## A small desktop timing experiment

This runnable experiment simulates periodic desktop status updates. The work itself is represented by a short sleep, to keep the example straightforward. We inject occasional longer delays to mimic desktop activity; these are not measurements of actual workload on your machine.

The loop schedules successive target times relative to a fixed starting point, then records both wake lateness and work duration. A second loop after the measurements prints the results instead of adding console I/O inside the measured loop.

```cpp
#include <algorithm>
#include <chrono>
#include <iostream>
#include <thread>
#include <vector>

using namespace std::chrono;
using namespace std::chrono_literals;

int main() {
    constexpr int samples = 50;
    constexpr auto period = 20ms;
    std::vector<double> lateness;
    std::vector<double> work_time;
    lateness.reserve(samples);
    work_time.reserve(samples);
    int misses = 0;

    auto due = steady_clock::now();
    for (int i = 0; i < samples; ++i) {
        std::this_thread::sleep_until(due);
        const auto started = steady_clock::now();

        std::this_thread::sleep_for(i % 10 == 0 ? 25ms : 1ms);

        const auto finished = steady_clock::now();
        lateness.push_back(duration<double, std::milli>(
            started - due).count());
        work_time.push_back(duration<double, std::milli>(
            finished - started).count());

        if (finished > due + period) ++misses;
        due += period;
    }

    std::ranges::sort(lateness);
    std::ranges::sort(work_time);
    std::cout << "samples: " << samples << '\n'
              << "median start lateness (ms): "
              << (lateness[24] + lateness[25]) / 2 << '\n'
              << "max start lateness (ms): "
              << lateness.back() << '\n'
              << "max work duration (ms): "
              << work_time.back() << '\n'
              << "deadline misses: " << misses << '\n';
}
```

Compile with `g++ -std=c++20 -Wall -Wextra -pthread timing.cpp -o timing`.

Example output shape, not a benchmark result:

```text
samples: 50
median start lateness (ms): [measured value]
max start lateness (ms): [measured value]
max work duration (ms): [measured value]
deadline misses: [measured count]
```

You should see the occasional simulated delay reflected in the maximum work duration, and at least those overlong updates should miss their deadline. Actual numbers depend on thread scheduling and system load. Do not compare them blindly across machines.

## Why absolute scheduling matters

If a loop simply sleeps for the period after doing each unit of work, the update interval includes the work duration plus the sleep duration. Each repetition adds further drift from the original cadence.

Using `due += period` keeps the scheduled times anchored to the original timeline. But it introduces a choice when work falls behind: should the application catch up, coalesce updates, or skip stale refreshes? The example preserves every scheduled iteration for measurement. A graphical status panel often prefers coalescing outdated visual updates, since drawing several obsolete frames may waste processing. A robot's control loop makes the same choice for a different reason: rather than running several late cycles back to back, it usually skips ahead to the next future slot and counts the overrun, because every cycle should act on fresh sensor data.

`sleep_until` does not promise punctual waking. The OS scheduler decides when runnable threads execute. Measuring observed lateness is how we learn what happened rather than assuming theoretical precision.

## Summaries and interpretation

A median describes the middle sample and helps understand typical behavior. A maximum exposes the biggest observed delay. A percentile such as p99 can describe how often long delays occur, but with only fifty observations it is a very coarse estimate. Gather a larger and representative sample before drawing conclusions about a latency distribution.

Also consider the effect of measurement itself. Printing a log line for every update, allocating memory during the timed loop, or instrumenting a program can change the timings substantially. Reserve storage before collecting data and print summaries afterward. Compare like with like: record compiler options, machine, workload and sample count.

No observed maximum establishes a guaranteed upper latency bound. A finite sample can only tell you about executions you measured. Treat the result as evidence to reason about responsiveness, not as a proof that the application's timing will always meet a deadline. When you need stronger guarantees, the lesson on memory resources and RTOS scheduling covers the two biggest sources of unpredictable delay: heap allocation and tasks of the wrong priority.

## Retrieval prompts

1. A task has a one-millisecond work duration but wakes fifteen milliseconds after its target. Which measurement explains the delayed update?
2. Why is repeatedly sleeping for the period after the work different from scheduling the next due time by adding the period to the previous target?

Pause before reading the answers.

### Answers

1. Start lateness is fifteen milliseconds; the one-millisecond work duration does not capture the scheduling delay.
2. Relative sleeps accumulate the work duration into the cadence. Absolute target times maintain the original requested schedule, though the task can still run late.

## References

- [C++20 working draft: steady clock](https://timsong-cpp.github.io/cppwp/n4861/time.clock.steady).
- [C++20 working draft: this_thread](https://timsong-cpp.github.io/cppwp/n4861/thread.thread.this), sleep behavior.
- [Linux man-pages: clock_nanosleep](https://man7.org/linux/man-pages/man2/clock_nanosleep.2.html), absolute sleeps and drifting relative sleeps.

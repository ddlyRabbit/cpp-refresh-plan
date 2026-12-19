# Memory resources and RTOS scheduling: making time predictable

A 100 Hz control loop has 10 ms per cycle. On a desktop, one call to `new` usually takes well under a microsecond, so allocating a few vectors per cycle looks harmless. The problem is the word *usually*. A general-purpose heap may take a lock that another thread holds, ask the operating system for more memory, or walk a fragmented free list. None of that has a bound you can write down. On a robot, the slow call arrives at a random moment, and the loop misses a deadline you cannot reproduce.

This lesson covers two tools that put time back under your control. C++17's polymorphic memory resources (PMR) let a container take its memory from a buffer you chose. A real-time operating system (RTOS) lets you say which task runs first, and it also brings a classic trap, priority inversion, that you will reproduce and fix.

## Part 1: where does a container's memory come from?

Two ideas are easy to mix up:

- A **memory resource** is an object that hands out raw bytes, such as `std::pmr::monotonic_buffer_resource`. It decides the *policy*.
- An **allocator** is the small handle a container stores. `std::pmr::polymorphic_allocator` is just a pointer to a memory resource, so `std::pmr::vector<T>` is a `std::vector<T>` whose allocator forwards to whichever resource you pass in.

```text
std::pmr::vector<Point> --- polymorphic_allocator --- memory_resource*
                                                          |
                          monotonic_buffer_resource ------+--> your 4 KB buffer
                                                          |    (full? ask upstream)
                                                          +--> null_memory_resource
                                                               (throws bad_alloc)
```

The standard library provides three resources worth knowing:

| Resource | Behaviour | Good for |
| --- | --- | --- |
| `monotonic_buffer_resource` | Hands out memory by moving a pointer forward; frees nothing until it is destroyed. | Scratch data for one cycle or one message. |
| `unsynchronized_pool_resource` | Pools of fixed-size blocks, reused after `deallocate`; one thread only. | Many small objects created and freed repeatedly. |
| `synchronized_pool_resource` | The same, with locking. | Pools shared between threads. |

A monotonic resource built on a fixed buffer with `null_memory_resource()` as its upstream gives you two guarantees: no heap call can happen, and running out of space throws `std::bad_alloc` at once rather than quietly falling back to the heap.

## Prove it with a counting resource

The program below routes the *default* resource through a counter, so any heap use, even a hidden one, shows up. Save as `pmr.cpp`:

```cpp
#include <array>
#include <cstddef>
#include <iostream>
#include <memory_resource>
#include <new>
#include <vector>

// Forwards to another resource and counts calls, so we can prove
// where memory came from.
class CountingResource : public std::pmr::memory_resource {
public:
    explicit CountingResource(std::pmr::memory_resource* upstream)
        : upstream_{upstream} {}
    int allocations = 0;
private:
    void* do_allocate(std::size_t bytes, std::size_t align) override {
        ++allocations;
        return upstream_->allocate(bytes, align);
    }
    void do_deallocate(void* p, std::size_t bytes, std::size_t align) override {
        upstream_->deallocate(p, bytes, align);
    }
    bool do_is_equal(const memory_resource& other) const noexcept override {
        return this == &other;
    }
    std::pmr::memory_resource* upstream_;
};

struct Point { float x, y; };

int main() {
    CountingResource heap{std::pmr::new_delete_resource()};
    std::pmr::set_default_resource(&heap);   // count any stray heap use

    // One control cycle: an arena carved from a fixed buffer.
    alignas(std::max_align_t) std::array<std::byte, 4096> buffer;
    for (int cycle = 0; cycle < 3; ++cycle) {
        std::pmr::monotonic_buffer_resource arena{
            buffer.data(), buffer.size(), std::pmr::null_memory_resource()};
        std::pmr::vector<Point> points{&arena};
        points.reserve(200);
        for (int i = 0; i < 200; ++i)
            points.push_back({float(i), float(cycle)});
    }   // arena destroyed: everything released at once, no per-object free
    std::cout << "heap allocations after 3 cycles: " << heap.allocations << '\n';

    // Overflow is loud: the upstream is null_memory_resource.
    try {
        std::pmr::monotonic_buffer_resource arena{
            buffer.data(), buffer.size(), std::pmr::null_memory_resource()};
        std::pmr::vector<Point> too_many{&arena};
        too_many.reserve(1000);   // 8000 bytes > 4096
    } catch (const std::bad_alloc&) {
        std::cout << "arena full: bad_alloc instead of a hidden heap call\n";
    }

    // Trap: a copy does not inherit the source's resource.
    std::pmr::monotonic_buffer_resource arena{
        buffer.data(), buffer.size(), std::pmr::null_memory_resource()};
    std::pmr::vector<Point> original{&arena};
    original.assign(10, Point{1, 2});
    std::pmr::vector<Point> copy = original;
    std::cout << "copy uses arena? " << std::boolalpha
              << (copy.get_allocator().resource() == &arena)
              << ", heap allocations now: " << heap.allocations << '\n';
    std::pmr::set_default_resource(nullptr);   // restore before heap dies
}
```

```sh
g++ -std=c++20 -Wall -Wextra -Wpedantic pmr.cpp -o pmr
./pmr
```

Expected output:

```text
heap allocations after 3 cycles: 0
arena full: bad_alloc instead of a hidden heap call
copy uses arena? false, heap allocations now: 1
```

Three lessons are in those lines. Each cycle builds 200 points with no heap traffic, and destroying the arena releases everything in one step. An oversized request fails loudly. And copying a `pmr::vector` does **not** copy its resource: the copy uses the default resource, which here is the counted heap. That rule is deliberate, because the source's arena may not outlive the copy, but it surprises almost everyone. Copy into a vector you constructed with the right resource, or use the allocator-extended constructor `std::pmr::vector<Point> copy(original, &arena)`.

Two more rules: a resource must outlive every container that uses it, and a monotonic resource never reuses freed memory, so a long-lived container that grows and shrinks inside one will exhaust it.

## Part 2: what an RTOS adds

On a microcontroller without an operating system, code often runs as a **superloop**:

```text
superloop                              RTOS
for (;;) {                             task "control"   priority 3, every 10 ms
    read_sensors();                    task "telemetry" priority 2, every 50 ms
    run_control();                     task "logger"    priority 1, when idle
    send_telemetry();
    write_log();    <- one slow write  the scheduler preempts a lower priority
}                      delays control  the moment a higher one is ready
```

In a superloop, the control code waits for everything before it. An RTOS such as FreeRTOS, Zephyr or VxWorks runs each job as a task with a fixed priority and **preempts**: when a higher-priority task becomes ready, it runs immediately. A periodic control task in FreeRTOS looks like this:

```text
void control_task(void*) {
    TickType_t wake = xTaskGetTickCount();
    for (;;) {
        xTaskDelayUntil(&wake, pdMS_TO_TICKS(10));   // absolute schedule, no drift
        run_control();
    }
}
```

This is the same absolute scheduling idea as `sleep_until` in the runtime-timing lesson, with one difference: nothing of lower priority can delay the wake-up.

## Priority inversion

Preemption has a trap. Suppose the low-priority logger holds a lock that the high-priority control task needs. The control task blocks, which is expected for a short critical section. But now a medium-priority task with no interest in the lock becomes ready. It preempts the logger, so the logger cannot finish and release the lock, and the control task ends up waiting for the medium task's work as well. In 1997 this exact pattern kept resetting NASA's Mars Pathfinder lander until engineers turned on priority inheritance remotely.

**Priority inheritance** is the fix: while a low-priority task holds a lock that a higher-priority task is waiting for, it temporarily runs at the waiter's priority, so medium tasks cannot preempt it. In FreeRTOS, a mutex created with `xSemaphoreCreateMutex()` does this; a binary semaphore does not.

## Reproduce it on your Linux machine

FreeRTOS ships a simulator port that runs on Linux, so you can watch inversion happen without hardware. Save this as `inversion.cpp`:

```cpp
// Priority inversion on FreeRTOS, run on Linux with the POSIX simulator port.
#include <cstdio>
#include <cstring>

#include "FreeRTOS.h"
#include "semphr.h"
#include "task.h"

static SemaphoreHandle_t lock;          // guards a shared sensor buffer

// Stand-in for real work: spins until it has *run* for `ticks` ticks.
// Ticks that pass while another task has the CPU do not count.
static void busy_for(TickType_t ticks) {
    TickType_t last = xTaskGetTickCount(), done = 0;
    while (done < ticks) {
        const TickType_t now = xTaskGetTickCount();
        if (now - last == 1) ++done;     // we were running for that tick
        last = now;
    }
}

static void low_task(void*) {           // priority 1: logger
    xSemaphoreTake(lock, portMAX_DELAY);
    busy_for(30);                        // 30 ms of work holding the lock
    xSemaphoreGive(lock);
    vTaskDelete(nullptr);
}

static void medium_task(void*) {        // priority 2: needs no lock at all
    vTaskDelay(pdMS_TO_TICKS(10));
    busy_for(100);                       // 100 ms of unrelated CPU work
    vTaskDelete(nullptr);
}

static void high_task(void*) {          // priority 3: control loop
    vTaskDelay(pdMS_TO_TICKS(5));
    const TickType_t asked = xTaskGetTickCount();
    xSemaphoreTake(lock, portMAX_DELAY);
    const TickType_t waited = xTaskGetTickCount() - asked;
    xSemaphoreGive(lock);
    std::printf("control task waited %lu ms for the lock\n",
                static_cast<unsigned long>(waited));
    vTaskEndScheduler();
}

int main(int argc, char** argv) {
    const bool use_mutex = argc > 1 && std::strcmp(argv[1], "mutex") == 0;
    // A mutex has priority inheritance; a binary semaphore does not.
    lock = use_mutex ? xSemaphoreCreateMutex() : xSemaphoreCreateBinary();
    if (!use_mutex) xSemaphoreGive(lock);   // binary semaphores start empty
    std::printf("%s: ", use_mutex ? "mutex" : "binary semaphore");
    std::fflush(stdout);

    xTaskCreate(low_task, "low", configMINIMAL_STACK_SIZE, nullptr, 1, nullptr);
    xTaskCreate(medium_task, "medium", configMINIMAL_STACK_SIZE, nullptr, 2, nullptr);
    xTaskCreate(high_task, "high", configMINIMAL_STACK_SIZE, nullptr, 3, nullptr);
    vTaskStartScheduler();               // returns after vTaskEndScheduler
}
```

Save this as `FreeRTOSConfig.h` in the same folder:

```c
#ifndef FREERTOS_CONFIG_H
#define FREERTOS_CONFIG_H
#define configUSE_PREEMPTION                1
#define configUSE_IDLE_HOOK                 0
#define configUSE_TICK_HOOK                 0
#define configTICK_RATE_HZ                  1000
#define configMAX_PRIORITIES                5
#define configMINIMAL_STACK_SIZE            ( ( unsigned short ) PTHREAD_STACK_MIN )
#define configTOTAL_HEAP_SIZE               ( ( size_t ) ( 64 * 1024 ) )
#define configMAX_TASK_NAME_LEN             12
#define configUSE_16_BIT_TICKS              0
#define configIDLE_SHOULD_YIELD             1
#define configUSE_MUTEXES                   1
#define configUSE_COUNTING_SEMAPHORES       1
#define configUSE_TIME_SLICING              1
#define configSUPPORT_DYNAMIC_ALLOCATION    1
#define configSUPPORT_STATIC_ALLOCATION     0
#define configCHECK_FOR_STACK_OVERFLOW      0
#define configUSE_TRACE_FACILITY            0
#define configUSE_TIMERS                    0
#define configUSE_CO_ROUTINES               0
#define INCLUDE_vTaskDelay                  1
#define INCLUDE_xTaskDelayUntil             1
#define INCLUDE_vTaskDelete                 1
#define INCLUDE_xTaskGetSchedulerState      1
#define configASSERT( x ) if( ( x ) == 0 ) { abort(); }
#include <limits.h>
#include <stdlib.h>
#endif
```

Build and run:

```sh
git clone --depth 1 https://github.com/FreeRTOS/FreeRTOS-Kernel
K=FreeRTOS-Kernel; P=$K/portable/ThirdParty/GCC/Posix
for f in $K/tasks.c $K/queue.c $K/list.c $P/port.c $P/utils/wait_for_event.c \
         $K/portable/MemMang/heap_3.c; do
    gcc -c -O1 -I. -I$K/include -I$P -I$P/utils "$f"
done
g++ -std=c++20 -O1 -I. -I$K/include -I$P -I$P/utils inversion.cpp *.o -pthread -o inversion
./inversion
./inversion mutex
```

Expected output (each figure can differ by a few milliseconds from run to run):

```text
binary semaphore: control task waited 126 ms for the lock
mutex: control task waited 26 ms for the lock
```

With the binary semaphore, the control task waits for the rest of the logger's 30 ms of work *and* all 100 ms of the medium task. With the mutex, the logger inherits priority 3, finishes its remaining 25 ms or so, and hands over the lock. The medium task runs only after the control task is done.

## C++ habits for hard real-time tasks

- Allocate everything at start-up. After that, use fixed buffers, PMR arenas or static allocation (`xTaskCreateStatic` in FreeRTOS). Many safety standards forbid heap use after initialisation.
- Keep critical sections short, and use a mutex, never a binary semaphore, for mutual exclusion between tasks of different priorities.
- Keep interrupt handlers minimal: record the event and wake a task.
- Many embedded builds use `-fno-exceptions -fno-rtti`, so be comfortable with error codes and result types as well as exceptions.
- Guidelines such as MISRA C++:2023 and AUTOSAR C++14 turn these habits into checkable rules. Read them as a comparison with how you write desktop C++, not as a list to memorise.

## Retrieval prompts

1. What is the difference between `std::pmr::polymorphic_allocator` and `std::pmr::monotonic_buffer_resource`?
2. You copy a `pmr::vector` that lives in an arena. Where does the copy's memory come from, and how do you keep it in the arena?
3. Why did the control task wait about 126 ms with the binary semaphore, but only about 26 ms with the mutex?

## Answers

1. The memory resource decides how bytes are handed out. The polymorphic allocator is the handle stored inside the container, and it simply forwards requests to a resource.
2. From the default resource, normally the heap, because a copy does not inherit the source's resource. Construct the copy with the arena explicitly, for example `pmr::vector<Point> copy(original, &arena)`.
3. Without inheritance, the medium task preempted the logger, so the control task waited for the logger's remaining work plus the medium task's 100 ms. With the mutex, the logger ran at priority 3 until it released the lock.

## References

- [C++20 working draft: memory resources](https://timsong-cpp.github.io/cppwp/n4861/mem.res), including the pool and monotonic resources.
- FreeRTOS, [Mutexes and priority inheritance](https://www.freertos.org/Real-time-embedded-RTOS-mutexes.html).
- FreeRTOS, [Linux simulator (POSIX port)](https://www.freertos.org/FreeRTOS-simulator-for-Linux.html).
- Mike Jones, [What really happened on Mars Rover Pathfinder](https://www.cs.cornell.edu/courses/cs614/1999sp/papers/pathfinder.html), based on David Wilner's account of the incident.

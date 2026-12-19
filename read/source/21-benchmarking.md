# A benchmark is an experiment, not a stopwatch

Two versions of a desktop application's tag-search routine produce identical results. One author claims a threefold speedup based on clicking the search button once. A colleague runs the new version on another machine and observes no improvement. Neither measurement tells us enough to resolve the disagreement.

Performance data is useful when someone else can reproduce it and when the measured quantity corresponds to the claim. A return to modern C++ is a good opportunity to replace "it feels faster" with a small, disciplined experiment.

## Define the experiment before measuring

Suppose our desktop application needs to count matching labels in a collection. Start by stating the input, operation, expected result and unit: count occurrences of the value 7 in a vector containing 200,000 integers, reporting elapsed microseconds per complete scan.

Do we mean the time spent loading the file, parsing its entries, constructing the vector, searching it, or all of those together? A benchmark for the whole action may be useful for the user experience; a benchmark of an isolated function is better for understanding that function's performance. Both measurements can be valid, but they answer different questions.

```text
setup                 measurement                 reporting
create fixture  --> [ count labels ]  --> verify result + record time
                       repeat
```

The input should represent the workload the conclusion claims to describe. If every input is the same value, a benchmark may reveal something different from counting across mixed data. If the input fits in memory on one system but not another, the operating conditions may also change. A single convenient fixture is not a representative sample of every application workload.

## A small C++20 experiment

This example uses a data set constructed at runtime, measures a single operation per repetition, and reports a summary. The default seed gives a reproducible fixture. The data construction and output occur outside each measured interval.

```cpp
#include <algorithm>
#include <chrono>
#include <cstdint>
#include <iostream>
#include <random>
#include <vector>

int main() {
    using Clock = std::chrono::steady_clock;
    std::mt19937 gen(12345);
    std::vector<int> data;
    data.reserve(200000);
    for (int i = 0; i < 200000; ++i)
        data.push_back(static_cast<int>(gen() % 16u));

    std::size_t expected = 0;
    for (int x : data) expected += x == 7;

    std::vector<double> times;
    times.reserve(9);
    for (int i = 0; i < 9; ++i) {
        const auto start = Clock::now();
        const auto result = std::count(data.begin(), data.end(), 7);
        const auto stop = Clock::now();
        if (static_cast<std::size_t>(result) != expected) return 1;
        times.push_back(
            std::chrono::duration<double, std::micro>(stop - start)
                .count());
    }

    std::sort(times.begin(), times.end());
    std::cout << "matches: " << expected << "\n"
              << "runs: " << times.size() << "\n"
              << "median_us: " << times[times.size() / 2] << "\n"
              << "min_us: " << times.front() << "\n"
              << "max_us: " << times.back() << "\n";
}
```

Compile in release mode with `g++ -std=c++20 -O2 benchmark.cpp -o benchmark`. Expect a match count of 12250, nine runs and three timing values whose numerical values vary. The median should lie between the minimum and maximum. The code uses `steady_clock` to measure intervals without depending on adjustments to wall-clock time.

This is a teaching harness, not a robust microbenchmark framework. A compiler is permitted to eliminate or move work when observable program behavior does not change. Checking the result helps preserve meaning, but does not guarantee all intended work remains inside the timestamps, especially for repeated pure computations. Production microbenchmarks require a framework or carefully inspected generated code to rule out such artifacts. Google's Benchmark library documents tools for this purpose.

## Noise and the limits of a single number

Suppose your nine observations, in microseconds, are:

```text
 30  31  30  32  29  31  30  89  30
```

One measurement is much larger. The median is 30; the range is 29 to 89. The mean is 36.9 when rounded to one decimal place. A background task interrupting the benchmark could explain the outlier, but without further evidence that is only a hypothesis.

A warm-up can reduce differences between a cold and a previously accessed working set. The right policy depends on the behavior you care about. Sometimes the first-use measurement is exactly the thing the user experiences, so discarding it would be misleading. Measure and label a cold and warm scenario separately when both matter.

When comparing approaches, hold the fixture, machine, compiler, optimization mode, run count and timing boundary constant. Save raw observations. Specify whether your statistic is elapsed time or CPU time, and avoid drawing conclusions about tiny differences that are on the scale of observed variation. For real experiments also record dependency versions and other environmental details.

An empty collection should still produce zero matches. A collection containing only the desired value should produce its full length. Before trusting timings, check that both implementations return the same correct results for these inputs. Correctness isn't optional just because the purpose is performance.

Finally, be specific about the conclusion. "The new desktop tag search yielded a lower median on this fixture with this compiler, on this machine" describes evidence. "The new design is always faster" makes an unsupported universal claim.

## Retrieve before you reread

1. What would be wrong with timing fixture creation for one version but excluding it for the other?
2. Why might comparing two single measurements give a false conclusion, even if the code is correct?

## Check your answers

1. The measured operation differs between versions, so the elapsed times are not comparable as measurements of the search routine.
2. Runtime environments vary: caches, scheduling, CPU frequency and background work can introduce noise. Repeat and report measurements with their variation; do not infer universal superiority from one observation.

## References

- [Google Benchmark user guide: timing, repeated runs, statistics and preventing unwanted compiler optimizations](https://github.com/google/benchmark/blob/main/docs/user_guide.md)
- [Google Benchmark: reducing variance](https://github.com/google/benchmark/blob/main/docs/reducing_variance.md)

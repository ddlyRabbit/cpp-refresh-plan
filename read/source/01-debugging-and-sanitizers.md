# Debugging and sanitizers: make the failure tell its story

A crash is often the most useful thing a program can do. It gives you a reproducible observation, an input, and occasionally a precise instruction where something went wrong. A program quietly producing invalid results may be much harder to investigate. The trick is to get the machine to tell you what happened before you make your next change.

If you have been away from C++ for five years, don't rebuild your old habit of scattering logging statements around a suspicious function. Start with a small failing case and use the tools in the order that makes each question easiest to answer. The compiler tells you whether your source is legal. The debugger lets you inspect a particular execution. Sanitizers insert runtime checks to expose defects that normally escape notice. They complement each other, rather than competing.

## A useful mental model

```text
source -> compiler -> executable -> running program
            |             |             |
         warnings       symbols       values and stack
                           |             |
                           +----- debugger
                                         |
                              sanitizers detect misuse
```

Debug information associates machine instructions and storage locations with source constructs. With adequate symbols, GDB can display function names, source lines and variables instead of just addresses. Optimization can change or eliminate the variables you expect to see. That's why our initial reproduction uses `-g -O0`, rather than trying to make a highly optimized production binary resemble a source-level trace.

The optimizer matters because undefined behavior (UB) does not merely mean a crash. It means the language no longer imposes the behavior we were counting on. Reading an element outside a container's valid range can appear to work today and explode with different input, compiler or memory layout. Repeated successful output is not a safety proof.

## Work through two failures

Save this file as `debug.cpp`. It contains two deliberately distinct errors. The first is a deterministic range mistake. The second deliberately exercises invalid memory access for a sanitizer demonstration.

```cpp
#include <cassert>
#include <iostream>
#include <string_view>
#include <vector>

int sum(const std::vector<int>& v) {
    int total = 0;
    for (std::size_t i = 0; i + 1 < v.size(); ++i) {
        total += v[i]; // deliberately skips the last value
    }
    return total;
}

void invalid_access() {
    std::vector<int> v{10, 20, 30};
    std::cout << v[v.size()] << '\n'; // deliberately invalid
}

int main(int argc, char** argv) {
    if (argc > 1 && std::string_view{argv[1]} == "bounds") {
        invalid_access();
        return 0;
    }
    const std::vector<int> v{10, 20, 30};
    const int actual = sum(v);
    std::cout << "sum = " << actual << std::endl;
    assert(actual == 60);
}
```

Build with the compiler already available on your Linux machine:

```sh
g++ -std=c++20 -g -O0 -Wall -Wextra -Wpedantic debug.cpp -o debug
./debug
```

Expected: `sum = 30`, followed by a failed assertion and abnormal termination. Warnings won't necessarily catch the loop: the source is legal C++, just not the computation we intended.

Launch GDB:

```sh
gdb ./debug
```

At its prompt:

```text
break sum
run
next
next
print i
print v.size()
print total
next
backtrace
```

The precise line on which execution stops can vary. If a variable is outside its scope, advance to the loop before inspecting it. `next` advances over source statements while `step` can enter a function call. `continue` resumes execution until another breakpoint or program termination. `backtrace` displays the active call chain; `frame 1` selects a caller if it exists. Write down the expected loop indices before stepping again: three values require visiting 0, 1 and 2. Our condition visits 0 and 1 only.

Fix the condition to `i < v.size()`. Rebuild and run. Expected:

```text
sum = 60
```

Try an empty vector and a single element as additional checks. Their correct sums are zero and that element, respectively. The changed condition handles both. An assertion is useful during development, but it can be removed by `NDEBUG`, so don't use it as a substitute for validating untrusted input.

## Make invisible damage visible

Now build a separate instrumented executable. GCC and Clang support these flags on common desktop targets; the compiler must also link the sanitizer runtime.

```sh
g++ -std=c++20 -g -O1 -fno-omit-frame-pointer \
    -fsanitize=address,undefined debug.cpp -o debug_san
./debug_san bounds
```

Expected for the deliberately invalid access: a sanitizer report, commonly `AddressSanitizer: heap-buffer-overflow`, pointing to the read in `invalid_access` and identifying the allocation. Addresses, source locations and exact diagnostic text will differ. The instrumented program should fail; there is no correct numeric answer to an out-of-bounds access.

AddressSanitizer (ASan) uses compiler-inserted checks and shadow information about accessible memory. In this case, `operator[]` doesn't do a standard bounds check, but ASan can expose an access past the allocated storage. UBSan adds checks for a different set of language-level mistakes, such as certain invalid arithmetic operations or misaligned accesses. Neither can prove a program free of defects. ASan also cannot reliably diagnose every violation of a container's logical size when the address remains inside an allocated buffer.

Fix the intentional bug by changing the index to `v.size() - 1` for this known nonempty vector, or use `v.back()` after checking `!v.empty()` for general input. In code where an invalid index is an ordinary possibility, `v.at(i)` gives defined error behavior by throwing `std::out_of_range`.

Run the same instrumented command again: it should print `30`, with no sanitizer report for this test.

## Keep the workflow

The important sequence is: reproduce, state the expectation, inspect the execution, establish the defective assumption, fix it, and replay the same input. A successful test proves the observed case; complementary edge cases establish confidence in the general behavior. Keep sanitizer builds separate from timing benchmarks because instrumentation changes execution costs. Later, when we study concurrency, we'll introduce ThreadSanitizer in another build; don't combine it indiscriminately with ASan.

## Retrieval prompts

1. A wrong result passes a warning-clean build. Why is that unsurprising, and what is your next step?
2. Why might an invalid vector index escape ASan, and how would you add a check at the API boundary?

## Answers

1. A well-formed program can implement the wrong logic. Reproduce the smallest failing input, set a breakpoint and inspect the condition and values against a stated expectation.
2. The index may be outside `size()` but still inside allocated capacity. Check `i < size()` before unchecked access or use `at()` where throwing on invalid access is the intended contract.

## References

- [GNU GDB manual: sample debugging session](https://sourceware.org/gdb/current/onlinedocs/gdb.html/Sample-Session.html)
- [LLVM Clang: AddressSanitizer usage and limitations](https://clang.llvm.org/docs/AddressSanitizer.html)
- [LLVM Clang: UndefinedBehaviorSanitizer](https://clang.llvm.org/docs/UndefinedBehaviorSanitizer.html)

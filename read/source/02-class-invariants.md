# Class invariants: prevent invalid states instead of chasing them

Imagine a temperature interval being passed among several parts of a data-processing application. Every consumer needs to assume that its lower endpoint is no greater than its upper endpoint. If that assumption is represented only by a comment, every call site needs to decide whether it trusts the comment. A single accidental assignment can make a downstream calculation return an impossible answer.

An invariant is a condition that remains true for an object's usable lifetime. It gives a class a meaningful contract, not merely an assembly of fields. For an interval we might choose `low <= high`; for a collection, perhaps `length <= capacity`. The purpose is to concentrate enforcement in one place so other code can reason about the object confidently. Once you start designing around invariants, the distinction between an object and a bag of bytes becomes much more useful than the distinction between `class` and `struct` syntax.

## Construct usable objects

The constructor should establish the invariant before the object becomes available to callers. If construction cannot succeed, the constructor can report failure by throwing. There is no successfully constructed invalid object for the caller to repair later. A factory returning an optional or error-bearing result is also a reasonable design when failure is expected and exceptions don't match the surrounding API.

Inside a constructor body, the member subobjects have already been initialized. A member initializer list lets you choose how each is initialized rather than default-constructing it and assigning later. That difference matters for types that cannot be default-constructed, reference members, constant members, and expensive objects. Member construction follows their declaration order in the class even when the initializer list puts them in a different order. Match the two orders so readers don't have to reconstruct the rules from memory.

```text
allocate storage for Interval
        |
construct low_ then high_ (declaration order)
        |
constructor checks invariant
   /                    \
fail: throw             pass: usable object
                         |
                         public operations preserve invariant
```

## Build an interval with a meaningful API

This original C++20 example stores a closed integer interval and exposes only operations that preserve its validity. Save it as `interval.cpp`.

```cpp
#include <cassert>
#include <iostream>
#include <stdexcept>
#include <utility>

class Interval {
    int low_;
    int high_;

    static void validate(int low, int high) {
        if (low > high) {
            throw std::invalid_argument("reversed endpoints");
        }
    }

public:
    Interval(int low, int high) : low_{low}, high_{high} {
        validate(low_, high_);
    }

    int low() const noexcept { return low_; }
    int high() const noexcept { return high_; }

    bool contains(int value) const noexcept {
        return low_ <= value && value <= high_;
    }

    void set_bounds(int low, int high) {
        validate(low, high); // may throw before changing us
        low_ = low;
        high_ = high;
    }
};

int main() {
    Interval window{10, 20};
    assert(window.contains(10));
    assert(window.contains(20));
    assert(!window.contains(21));

    try {
        window.set_bounds(30, 10);
    } catch (const std::invalid_argument& e) {
        std::cout << e.what() << '\n';
    }
    assert(window.low() == 10 && window.high() == 20);

    Interval copy = window;
    copy.set_bounds(12, 12);
    assert(copy.contains(12));
    assert(window.low() == 10 && window.high() == 20);
    Interval moved = std::move(copy);

    std::cout << window.low() << ',' << window.high() << '\n';
    std::cout << moved.low() << ',' << moved.high() << '\n';

    try {
        Interval invalid{2, 1};
    } catch (const std::invalid_argument&) {
        std::cout << "construction rejected\n";
    }
}
```

Compile and run:

```sh
g++ -std=c++20 -Wall -Wextra -Wpedantic interval.cpp -o interval
./interval
```

Expected:

```text
reversed endpoints
10,20
12,12
construction rejected
```

Notice three choices. The representation is private so arbitrary assignments cannot break the condition. `set_bounds` checks both endpoints before modifying either. Once validation passes, the two integer assignments cannot throw; if validation fails, the object is unchanged. The example therefore provides the strong error guarantee for that operation. And the inclusive endpoint tests confirm our mathematical definition, including the singleton interval `{12,12}`.

Why not provide `set_low` and `set_high` independently? You could, but updating `{10,20}` to `{30,40}` would then require a carefully chosen order. The safe operation is the one which expresses the caller's intention directly: replace both endpoints together. Invariants often tell you which functions ought to exist.

## The Rule of Zero

Our class has no explicit destructor, copy constructor, move constructor, copy assignment or move assignment. The compiler-generated behavior for two independent integers already preserves the representation's intended semantics. Copying creates independent values. Moving these particular scalar members also leaves a straightforward value; do not extrapolate that promise to every moved-from class.

This is the Rule of Zero: where possible, let members with appropriate ownership semantics do their own resource management. For instance, an owning list can use `std::vector` rather than maintaining an allocated buffer and manually writing its destructor and copy logic. A class holding a file resource might compose an appropriate RAII wrapper. Separate the resource-management responsibility from higher-level domain behavior.

The rule is a design heuristic, not proof of correctness. If an object stores two members whose values depend on each other, automatic movement of one member may invalidate its relation to the other in the moved-from object. Suppose a class stores a `std::string` and a cached character count. Moving the string leaves its source valid but unspecified; blindly copying the cached count may then break the invariant. Instead of immediately adding five handwritten special members, first consider removing the redundant count and returning `text.size()`. The simpler representation makes the correct behavior automatic.

Likewise, a pointer into a class's own storage may still point into the old object after default copying. The relationship must be maintained explicitly, or represented by an index that copies correctly. This is where understanding the invariant matters more than treating a rule as a checkbox.

## Edge cases and review

An empty mathematical interval may or may not be permitted by a different class contract. Here `{x,x}` is a singleton; reversed endpoints are forbidden. Be precise about this when tests are written. `contains` compares values without subtraction, which avoids an avoidable overflow for extreme integer endpoints. Our constructor accepts all representable `int` values because it has no additional domain bound.

For expected invalid inputs, throw or return an error at the boundary. An assertion is better suited to an internal assumption whose violation indicates a programmer error. Do not rely on assertions to enforce publicly reachable invariants in release builds.

## Retrieval prompts

1. What does `Interval::set_bounds` guarantee when validation throws, and why?
2. Why can a class with a string and a cached size be a bad Rule-of-Zero design?

## Answers

1. It preserves the prior endpoints because validation occurs before modification; after validation, assignments of these integers cannot fail.
2. A default move can change the string while leaving the corresponding scalar cache intact in the source. Derive the count from the string to eliminate the dependency, or explicitly maintain it when required.

## References

- [C++ Core Guidelines: define a constructor when a class has an invariant](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#Rc-ctor)
- [C++ Core Guidelines: Rule of Zero](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#Rc-zero)
- [Arthur O'Dwyer: Rule-of-Zero pitfall](https://quuxplusone.github.io/blog/2019/08/20/rule-of-zero-pitfall/)

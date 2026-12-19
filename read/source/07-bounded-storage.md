# Bounded storage: capacity is not object lifetime

A fixed-capacity container is a useful thought experiment because it forces us to separate two things that a dynamic vector normally handles on our behalf: the space available for objects and the objects that are actually alive. Imagine an application that collects up to sixteen status records per cycle. You know the upper bound. You want deterministic storage consumption by the collection itself, while preserving the ability to begin with no records and add or remove them later.

You could use a vector and reserve sixteen entries. But reserve is not a capacity limit; the vector can allocate again when appending a seventeenth record. You could use an array of sixteen records. That fixes the physical size but constructs every record, even if only two records are needed. It may not compile if the record has no default constructor. A bounded-capacity collection is a different abstraction: fixed storage, variable number of active objects.

## Storage and lifetime are different

C++ objects occupy suitably aligned memory and have lifetimes. Just because enough bytes exist to store a value of type `T`, you are not automatically entitled to treat those bytes as a live `T`. Construction establishes the lifetime of an ordinarily constructed class object, and destruction ends it. A storage-owning container must respect both events.

```text
capacity = 4, size = 2
slot:      0      1      2      3
         [live] [live] [free] [free]

emplace succeeds in slot 2 -> size becomes 3
emplace throws             -> size must stay 2
pop last object            -> destroy it, then size becomes 1
```

A usable container must know which entries are live and ensure they are destroyed exactly once. If construction can throw, it cannot count an entry as alive before construction succeeds. An invariant for a simple sequential container is that the first `size()` slots are engaged and all other slots are empty.

## A safe C++20 teaching implementation

Use `std::optional<T>` inside an array as a first implementation. An empty optional owns storage for a possible `T` without requiring a live `T`. It also tracks engagement and performs correct destruction. This lets us explore bounded storage and lifetime invariants without jumping straight to manual placement construction.

Save this as `bounded.cpp`:

```cpp
#include <array>
#include <cassert>
#include <cstddef>
#include <iostream>
#include <optional>
#include <stdexcept>
#include <type_traits>
#include <utility>

template<class T, std::size_t N>
class Bounded {
    static_assert(std::is_nothrow_destructible_v<T>);
    std::array<std::optional<T>, N> slots_{};
    std::size_t size_ = 0;

public:
    Bounded() = default;
    // Limit the teaching API: moving or assigning arbitrary T needs
    // separate analysis of exception guarantees and invariants.
    Bounded(const Bounded&) = delete;
    Bounded& operator=(const Bounded&) = delete;

    std::size_t size() const noexcept { return size_; }
    static constexpr std::size_t capacity() noexcept { return N; }

    template<class... Args>
    T& emplace(Args&&... args) {
        if (size_ == N) {
            throw std::length_error("full");
        }
        T& result = slots_[size_].emplace(std::forward<Args>(args)...);
        ++size_; // only after successful construction
        return result;
    }

    void pop() {
        if (size_ == 0) {
            throw std::out_of_range("empty");
        }
        slots_[size_ - 1].reset();
        --size_;
    }

    const T& back() const {
        if (size_ == 0) {
            throw std::out_of_range("empty");
        }
        return *slots_[size_ - 1];
    }
};

struct Record {
    int value;
    explicit Record(int n) : value{n} {
        if (n < 0) {
            throw std::invalid_argument("negative value");
        }
    }
    ~Record() noexcept { std::cout << "destroy " << value << '\n'; }
};

int main() {
    Bounded<Record, 2> records;
    records.emplace(10);
    try {
        records.emplace(-1);
    } catch (const std::invalid_argument&) {
        std::cout << "rejected, size=" << records.size() << '\n';
    }
    assert(records.size() == 1);
    records.emplace(20);
    try {
        records.emplace(30);
    } catch (const std::length_error&) {
        std::cout << "full, size=" << records.size() << '\n';
    }
    assert(records.size() == 2 && records.back().value == 20);
    records.pop();
    std::cout << "remaining=" << records.back().value << '\n';
}
```

Compile with `g++ -std=c++20 -Wall -Wextra -Wpedantic bounded.cpp -o bounded` and run. Expected:

```text
rejected, size=1
full, size=2
destroy 20
remaining=10
destroy 10
```

Failed construction doesn't print `destroy -1` because no completed Record object was constructed. The optional remains disengaged, preserving the invariant. The full-capacity check happens before indexing the array, making even `Bounded<Record,0>` well-defined for attempted insertion. The program relies on its optional members for automatic destruction of engaged elements. The logged destructor is a demonstration; in real types, keep destruction nonthrowing and be cautious with operations that may themselves throw.

## What this first design does and doesn't promise

This design requires no allocation by the container for its element slots, but a `T` can allocate internally. A bounded collection of strings might still allocate for its strings. A collection object can itself be on the heap, on the stack, or embedded in another object; fixed capacity does not inherently mean stack allocation.

Each `optional<T>` may need an engagement flag, padding and lifetime-management machinery. The active `T` objects are not guaranteed to form a contiguous array of `T`. That's a meaningful limitation, not just a micro-optimization. We haven't provided a `data()` function or iterator interface that would pretend all live records lie next to each other as a C++ array. Copy and assignment are deliberately omitted, and there is no automatic move operation for this teaching class. That keeps the initial guarantees honest.

A real contiguous static vector requires more careful storage and object-model work. It must address alignment, explicit construction and destruction, pointer validity, exceptions during operations such as insertion and relocation, and correct iterator behavior. The standard library provides `std::construct_at` and `std::destroy_at` to express appropriate lifetime operations in C++20, but using them on arbitrary bytes alone is not a proof of correct storage or pointer semantics. Start with the safe optional approach; treat a contiguous implementation as a deeper study. Boost already offers a dedicated static_vector for applications that require the real abstraction, and WG21 papers explain the trade-offs in standardizing a related container.

## Retrieval prompts

1. Why must the size increment occur after emplace successfully constructs the element? What if the element constructor throws?
2. Why can't the optional-based implementation expose T* data() and promise a contiguous range of size() elements? Does bounded capacity rule out heap allocations entirely?

## Answers

1. An increment before construction could report a live object in an empty slot. Because the operation constructs in a previously empty optional, failed construction leaves it empty and the original size is preserved.
2. The slots are optional objects, potentially with flags and padding; their contained values are not an array of T. The container itself does not allocate dynamically for its slot storage, but element constructors can allocate, and the container object itself can be dynamically allocated.

## References

- [Boost.Container static_vector documentation](https://www.boost.org/doc/libs/1_80_0/doc/html/boost/container/static_vector.html)
- [WG21 P0843R2 historical static_vector proposal](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2018/p0843r2.html)
- [C++20 working draft: object lifetime](https://timsong-cpp.github.io/cppwp/n4861/basic.life)
- [C++20 working draft: optional object construction](https://timsong-cpp.github.io/cppwp/n4861/optional)

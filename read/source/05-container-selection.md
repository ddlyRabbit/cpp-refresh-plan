# Choosing a container: think in operations, not names

You've received a long list of measurement records. The next part of your program needs to traverse all of them, calculate a summary, and sort them later by timestamp. Which container should you use? The tempting answer is to look up a complexity table and select the structure with the fastest insertion. But that answers an incomplete question. The right choice depends on how the data is used, when it changes, what relationships the caller relies on, and where the memory lives.

C++ makes those decisions quite visible. Unlike languages where a single built-in collection handles nearly everything, its containers communicate different guarantees. Learn those guarantees first, then consider performance.

## Start with the operations

Before selecting a structure, list what must be fast, stable or predictable. Do you look up a key? Need a sorted order? Add elements at the back? Frequently erase while holding references? Is the maximum size known? Do you need continuous memory for a library API? These are not incidental details; they are the shape of the problem.

| Container | Good starting point when | Important caveat |
| --- | --- | --- |
| `std::vector<T>` | Traversal, random access, appending, dense storage | Growth can relocate elements; interior insertion/erase shifts values. |
| `std::array<T,N>` | Exact size fixed at compile time, contiguous storage | All N elements are present, no variable length. |
| `std::deque<T>` | Both-end growth and random access | Not contiguous; iterator invalidation rules differ from vector. |
| `std::list<T>` | Stable addresses when inserting or erasing other nodes | No random access; per-node allocation and pointer chasing. |
| `std::map<K,V>` | Ordered keys, ordered iteration and range lookup | Logarithmic key operations; node overhead. |
| `std::unordered_map<K,V>` | Key lookup without sorted order | Average constant lookup, worst-case linear; rehash invalidates iterators. |

Vectors deserve to be our default for many sequences. Their contiguous storage is easy for a processor to read efficiently, and modern allocation policies normally amortize append growth. But don't treat defaults as laws. If a subsystem needs stable references while adding hundreds of elements, the invalidation rules become more important than a broad locality recommendation.

## Watch a vector change its shape

A vector owns a buffer, has a logical number of elements (`size()`), and may have additional storage available for growth (`capacity()`). Suppose it is full:

```text
old allocation: [ A ][ B ][ C ]   size = capacity = 3
                   ^ existing reference
append D  ->  allocate larger buffer
new allocation: [ A ][ B ][ C ][ D ][ unused ... ]
old allocation released; original reference is invalid
```

The following program forces growth beyond the current capacity without relying on a particular implementation's growth factor. It also demonstrates the difference between ordered and unordered key lookup.

Save it as `containers.cpp`.

```cpp
#include <cassert>
#include <iostream>
#include <iterator>
#include <list>
#include <map>
#include <string>
#include <unordered_map>
#include <vector>

int main() {
    std::vector<int> samples{10, 20, 30};
    const auto old_capacity = samples.capacity();
    const auto old_size = samples.size();
    samples.reserve(old_capacity + 1);
    assert(samples.capacity() > old_capacity);
    assert(samples.size() == old_size);
    std::cout << "vector: size preserved, capacity grew\n";
    // Any iterator or reference into the old allocation is invalid.
    // Reacquire with samples.begin(), samples[0], or samples.data().

    std::list<int> queue{10, 20, 30};
    auto middle = std::next(queue.begin());
    queue.push_front(5);
    queue.erase(std::prev(queue.end()));
    assert(*middle == 20);
    std::cout << "list: retained value " << *middle << '\n';

    std::map<std::string, int> ordered{{"zinc", 3}, {"iron", 1}};
    std::unordered_map<std::string, int> hashed{
        {"zinc", 3}, {"iron", 1}
    };
    ordered.emplace("copper", 2);
    hashed.emplace("copper", 2);
    for (const auto& [key, value] : ordered) {
        std::cout << key << '=' << value << ' ';
    }
    std::cout << '\n';
    std::cout << "lookup copper=" << hashed.at("copper") << '\n';
}
```

Compile with `g++ -std=c++20 -Wall -Wextra -Wpedantic containers.cpp -o containers` and run `./containers`.

Expected:

```text
vector: size preserved, capacity grew
list: retained value 20
copper=2 iron=1 zinc=3
lookup copper=2
```

Notice that we don't dereference, compare or print the old invalid pointer after `reserve`. We already know that requesting more capacity than the vector has requires growth, and the standard guarantees invalidation of existing iterators, references and pointers when reallocation occurs. The exact new capacity is implementation-dependent. With a list, our retained iterator refers to a node that was not erased. That guarantee is the point, rather than a particular address printed from a particular machine.

## Time complexity is a compass, not a stopwatch

`list::insert` at an already-known position is constant time. Finding the insertion position may require a linear walk. Moreover, a list needs node allocation and indirection. A vector moves elements when inserting in the middle, but its compact layout often makes scanning and small moves very cheap. These facts don't contradict one another: they measure different aspects of real cost.

For key lookup, an unordered map's average constant-time guarantee assumes the hash distributes keys suitably. A workload with severe collisions is different. A map instead provides ordered traversal and logarithmic lookup. Do not replace one with the other if order itself is required behavior.

`reserve` isn't a command to populate a vector. It changes available storage, while `resize` changes the number of objects that exist. `reserve` can avoid repeated allocation when a good total-size estimate is available, but reserving one extra element before each append can destroy the advantage of amortized growth. Measure representative workloads if performance really matters.

When iterating and modifying the same container, consult its invalidation rules. In a vector, erase invalidates iterators at or after the erased position; use the iterator returned by `erase` instead of incrementing the invalid one. An unordered-map rehash invalidates iterators but not references and pointers to existing elements. Erasing an element invalidates its own references and pointers. These distinctions are API contracts, not optimizations.

## Retrieval prompts

1. You call `reserve(100)` on an empty vector. Are there 100 usable elements? What costs and validity guarantees can change if `reserve` reallocates an existing vector?
2. Why might a vector outperform a list despite linear-time middle insertion? When does a list's guarantee become decisive?

## Answers

1. No; size remains zero. Allocation cost and capacity can change; reallocation invalidates prior references, pointers and iterators.
2. Dense storage, fewer allocations and better traversal locality can outweigh moving elements. Stable references/iterators to unaffected elements can justify a list when required by the design.

## References

- [C++20 working draft: vector capacity](https://timsong-cpp.github.io/cppwp/n4861/vector.capacity)
- [C++20 working draft: list modifiers](https://timsong-cpp.github.io/cppwp/n4861/list.modifiers)
- [C++20 working draft: unordered associative container requirements](https://timsong-cpp.github.io/cppwp/n4861/unord.req)
- [C++ Core Guidelines: prefer vector by default](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#Rsl-vector)

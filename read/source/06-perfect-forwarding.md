# Perfect forwarding: pass through the caller's intention

Imagine you are writing a factory function. Callers can supply an existing configuration object that they want to retain, or a temporary configuration object whose resources can safely be transferred. Your factory should not copy a temporary unnecessarily, nor unexpectedly consume an existing value. It is easy to implement either case alone; the interesting question is how to express one function that preserves both decisions.

Perfect forwarding is the technique used by generic wrappers, `std::make_unique`, container emplacement, and other library functions that construct or call something on behalf of someone else. To understand it, you need two different facts about a value: its type and the category of the expression being passed. C++ template deduction makes that distinction useful.

## The subtlety: a named reference is an lvalue

Here is the trap. When you declare a variable as `Widget&&`, the type is an rvalue reference. But the variable's name, used as an expression, is an lvalue. Once the object has a name, the language assumes you might need it again. Just passing that name onward will select an appropriate lvalue overload, regardless of the declared reference type.

`std::move` changes this behavior by casting the expression so that an rvalue overload can be selected. It does not actually perform a transfer, allocate memory or invoke a move constructor by itself. The recipient decides what to do with the supplied category. If you apply `std::move` unconditionally to a named argument in a generic wrapper, you may consume something the caller expected to keep.

`std::forward<T>` is the conditional version appropriate when `T` is deduced for a forwarding reference. It effectively casts to `T&&`. To see why this works, first understand the reference-collapsing rules.

## Deduction and reference collapsing

For the template `template<class T> void relay(T&& x)`, the parameter is a forwarding reference when `T` is a deduced, cv-unqualified template parameter. Here are typical input cases:

| Argument expression | Deduced T | Resulting parameter type | Result of std::forward<T>(x) |
| --- | --- | --- | --- |
| mutable named Item | Item& | Item& | lvalue |
| const named Item | const Item& | const Item& | const lvalue |
| temporary Item{} | Item | Item&& | xvalue |

The last row preserves the ability to bind an rvalue overload, but `std::forward` does not reproduce the original prvalue category exactly; it returns a reference. The important result here is that lvalue/rvalue overload selection remains correct.

Reference collapsing can be summarized this way: the presence of one `&` wins, except when both are `&&`. Thus `Item& &&` collapses to `Item&`, and `Item&& &&` collapses to `Item&&`. You rarely write these syntaxes directly; they appear when a template or alias combines reference types.

Not every `T&&` in C++ is a forwarding reference. A concrete `Item&&` is an ordinary rvalue reference. A `const T&&` is also not a forwarding reference. And in a class template, `T` might already have been specified for the instantiated class, rather than being deduced from the member function call. In those cases, the special deduction rule doesn't apply.

## Compare the three ways to relay an argument

Save as `forward.cpp`:

```cpp
#include <iostream>
#include <utility>

struct Item {};

void receive(Item&) {
    std::cout << "mutable lvalue\n";
}
void receive(const Item&) {
    std::cout << "const lvalue\n";
}
void receive(Item&&) {
    std::cout << "rvalue\n";
}

template<class T>
void naive(T&& x) {
    receive(x);
}

template<class T>
void force_move(T&& x) {
    receive(std::move(x));
}

template<class T>
void relay(T&& x) {
    receive(std::forward<T>(x));
}

int main() {
    Item existing;
    const Item retained;

    std::cout << "naive: ";
    naive(Item{});
    std::cout << "force: ";
    force_move(existing);

    std::cout << "relay existing: ";
    relay(existing);
    std::cout << "relay retained: ";
    relay(retained);
    std::cout << "relay temporary: ";
    relay(Item{});
}
```

Compile with:

```sh
g++ -std=c++20 -Wall -Wextra -Wpedantic forward.cpp -o forward
./forward
```

Expected:

```text
naive: mutable lvalue
force: rvalue
relay existing: mutable lvalue
relay retained: const lvalue
relay temporary: rvalue
```

The output is deliberately simple. Each `receive` overload reports which category it was offered. None actually transfers resources, so calling `force_move(existing)` does not damage this toy object; with a real consuming overload it could. The point is to detect incorrect intent before resource management makes the behavior harder to observe.

The same technique generalizes to multiple arguments using a deduced parameter pack. A factory might call `std::make_unique<Widget>(std::forward<Args>(args)...)`. Each expansion retains its respective argument's category. This is why a factory can take many constructor forms without a combinatorial collection of manually written overloads.

## Where forwarding does and doesn't belong

Use forwarding where a wrapper genuinely delegates construction or an operation. Don't make every function a forwarding-reference template simply because the syntax exists. A normal function that reads a large object can take `const T&`. A function that intentionally takes ownership may prefer a by-value parameter and move it into storage. Clear intent often beats generic machinery.

Treat a forwarded value as potentially consumed. If a wrapper forwards the same argument twice, an rvalue overload might move from it during the first call. The object could still be valid but its state unspecified by the type contract. Forward only at the final handoff unless you explicitly know the recipient is non-consuming. Reading a value before forwarding can be sensible; continuing to rely on its original contents afterward may not be.

Forwarding also doesn't extend lifetime. A function that returns a forwarding reference to a temporary may leave its caller with a dangling reference. If a generic wrapper stores a reference, decide whether it owns the data or only borrows it. The ability to express the original category does not grant ownership or extend the source's lifetime.

## Retrieval prompts

1. Why does `naive(Item{})` call the mutable-lvalue overload even though the incoming parameter's declared type is `Item&&`?
2. A template wrapper always calls `std::move(x)`. How does that differ from forwarding with deduced `T`? Does either operation itself move a resource?

## Answers

1. A named variable used as an expression is an lvalue, including a named rvalue-reference parameter. `std::forward` recovers an appropriate category for the handoff.
2. The unconditional cast permits consumption of lvalue arguments too; `std::forward<T>` preserves the caller's lvalue/rvalue distinction when `T` was deduced appropriately. Neither cast transfers resources by itself; the receiving operation determines that behavior.

## References

- [C++20 working draft: forwarding-reference deduction](https://timsong-cpp.github.io/cppwp/n4861/temp.deduct.call)
- [C++20 working draft: forward and move](https://timsong-cpp.github.io/cppwp/n4861/forward)
- [Bajamircea: move and forward with worked examples](https://bajamircea.github.io/coding/cpp/2016/04/07/move-forward.html)
- [C++ Core Guidelines: forward forwarding parameters](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#Rf-forward)

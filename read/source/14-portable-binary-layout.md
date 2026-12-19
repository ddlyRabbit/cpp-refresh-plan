# A file is a contract, not a memory dump

A desktop notebook application saves the number of notes in a small binary cache. The author writes a C++ structure to disk, opens it on the same machine, and celebrates. Six months later a new build refuses to read the cache. Nothing strange happened to the bytes: the assumptions about them changed.

The crucial distinction is between how a C++ implementation represents an object and how a file format represents information. By the end of this lesson, you should be able to design a byte layout, recognize the difference between alignment and endianness, and explain why a valid object representation is not automatically a stable format.

## Three pictures of one value

The integer 258 is 0x0102 in hexadecimal. A 16-bit value can be stored in two octets. On a little-endian machine, its least significant octet comes first; on a big-endian machine, the most significant one comes first.

```text
Value             0x0102
Little endian     02 01
Big endian        01 02

File contract     01 02 (always big endian)
```

An integer's mathematical value doesn't depend on the ordering of its bytes. The format, however, must specify an order. Choosing big endian is not inherently superior; being consistent is what matters.

C++20's `std::endian`, in `<bit>`, reports the implementation's native order. It is useful for inspecting a platform, but you can encode the order explicitly without even querying it. C++20 does not yet provide `std::byteswap`; that facility arrives in C++23.

Alignment is a separate concern. A compiler can put unused padding between data members to ensure that each starts at an address suitable for its type. It can also add tail padding so arrays of structures are correctly aligned. A structure containing one byte followed by a 32-bit integer often occupies eight bytes on common systems rather than five, but the exact arrangement is implementation-dependent. Inspecting the size on your machine tells you nothing about another machine's layout.

Nor is repeatedly reading via a pointer of a different type a valid general conversion. C++ imposes alignment, lifetime and type-access rules. C++20's `std::bit_cast` can copy a representation between equal-sized trivially copyable types under its specified constraints. That is a representation operation, not a serialization algorithm. It doesn't remove padding, change byte order, validate arbitrary bits, or turn an address into a meaningful persistent reference.

## Design the contract before the code

Let's define a toy desktop note-count cache. It is exactly eight octets:

| Offset | Length | Meaning |
|---|---:|---|
| 0 | 4 | ASCII magic bytes N O T E |
| 4 | 1 | Version, currently 1 |
| 5 | 1 | Reserved, must be zero |
| 6 | 2 | Unsigned count in big-endian order |

A count of 258 gives the golden byte sequence `4e 4f 54 45 01 00 01 02`. The format uses ASCII numeric values explicitly, and assumes eight bits per byte. The count is deliberately small; the caller must reject larger values before narrowing to the field type.

The disk-facing representation is an array of octets. The program-facing representation is the integer. There is no promise that the two objects have matching layouts.

## A round trip in C++20

```cpp
#include <array>
#include <climits>
#include <cstdint>
#include <iostream>
#include <optional>
#include <span>

static_assert(CHAR_BIT == 8);
using Bytes = std::array<unsigned char, 8>;

constexpr Bytes encode(std::uint16_t n) {
    return {0x4e, 0x4f, 0x54, 0x45, 1, 0,
            static_cast<unsigned char>(n >> 8),
            static_cast<unsigned char>(n & 0xffu)};
}

std::optional<std::uint16_t>
decode(std::span<const unsigned char> b) {
    if (b.size() != 8 || b[0] != 0x4e || b[1] != 0x4f ||
        b[2] != 0x54 || b[3] != 0x45 ||
        b[4] != 1 || b[5] != 0) return std::nullopt;
    return static_cast<std::uint16_t>(
        (static_cast<std::uint32_t>(b[6]) << 8) | b[7]);
}

int main() {
    constexpr auto b = encode(258);
    for (auto c : b)
        std::cout << std::hex << static_cast<unsigned>(c) << ' ';
    std::cout << "\n" << std::dec << decode(b).value() << "\n";
    auto invalid = b;
    invalid[4] = 2;
    std::cout << std::boolalpha << decode(invalid).has_value()
              << "\n" << decode(std::span{b}.first(7)).has_value()
              << "\n";
}
```

Expected output (hexadecimal values aren't zero-padded):

```text
4e 4f 54 45 1 0 1 2
258
false
false
```

No pointer cast is necessary. The shift selects the upper octet and the mask selects the lower one. The decoder converts to a sufficiently wide unsigned integer before shifting and rejects a malformed header before accessing any other fields. A `std::span` is a borrowed view; this function neither owns nor retains the input.

## A format that survives change

A round trip alone is a weak test: the writer and reader could make exactly the same mistake. Check the golden byte sequence independently. Then test zero, the maximum count, a damaged magic field, an unknown version, too few bytes and extra bytes. This format deliberately rejects trailing data.

A more complex format should define maximum record lengths, integer ranges, version behavior and optional fields. Validate sizes before allocation or indexing. Distinguish an unsupported version from a broken file if callers need that information. Never serialize object pointers, vtable addresses, or native struct padding. They have no durable meaning.

An application may later read or write the array through binary file streams, but the stream layer doesn't define the layout. The encode/decode contract does.

## Retrieve before you reread

1. A machine has a little-endian processor. Why does this encoder still write the count in big-endian order?
2. Two implementations can both decode their own files but disagree on a file saved by the other. What test would reveal the disagreement?

## Check your answers

1. Each output byte is extracted from the numerical value by shifts and masks; native in-memory byte order is irrelevant.
2. Verify both encoders against the same independently specified golden bytes and exchange fixtures from the two implementations. Also check malformed inputs rather than relying on symmetric round trips.

## References

- [WG21 P0463R1: the motivation for std::endian](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2017/p0463r1.html)
- [WG21 P0476R2: bit-casting object representations](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2018/p0476r2.html)

# Pixels, Lines, and Raster Grid Traversal

Imagine drawing a line in a paint application. The mathematical line has no width, and infinitely many points lie on it. Your screen, however, is a finite rectangle of discrete pixels. Which cells should change colour? It seems like a tiny implementation detail, until a line gets gaps, an endpoint disappears, or drawing from right to left produces an unexpected shape.

Grid traversal is the bridge between continuous geometry and discrete representation. In graphics, you need that bridge for line drawing, sampling a picture, and understanding why pixels are not the same thing as points in space.

## Two different questions

There are two related but distinct problems. A rasterizer chooses pixels to approximate a geometric line. A grid traversal algorithm can instead enumerate cells through which an ideal geometric segment actually passes. Those aren't interchangeable.

Think of a shallow diagonal drawn across four columns:

```text
y
3 | . . . .
2 | . . . X
1 | . X X .
0 | X . . .
    0 1 2 3  x
```

The rasterizer can select one preferred pixel per major-axis step. An exhaustive geometric traversal may include additional cells when a segment grazes an edge, depending on the convention. In this lesson we intentionally implement Bresenham-style **rasterization**, not exhaustive intersection. Our contract is simple: given integer pixel centres, draw a connected one-pixel-wide line, including both ends.

## Incremental error instead of repeated rounding

A straightforward method could calculate a slope, repeatedly evaluate the line equation, and round the result. But steep and vertical lines require extra handling; repeated floating-point arithmetic introduces a rounding decision at every step.

Bresenham's insight is that you can move one grid cell at a time while maintaining integer error. Instead of starting a calculation from scratch for every new pixel, update the decision from the previous step. This is a particularly useful way to think about algorithms: remember just the state required to make the next decision.

For a line going right and upward, the error records how far the selected discrete path has deviated from the ideal slope. The sign of the decision determines whether the next point changes only x or also changes y. A symmetric formulation supports all eight octants, including vertical and horizontal lines.

Here is a compact implementation with C++20 value semantics. It returns pixels in drawing order rather than manipulating a specific GUI library. That separation keeps the geometry testable without opening a window.

```cpp
#include <cstdlib>
#include <iostream>
#include <utility>
#include <vector>

using Pixel = std::pair<int, int>;

std::vector<Pixel> raster_line(Pixel a, Pixel b) {
    // Deliberately restricted to modest image coordinates.
    auto [x, y] = a;
    const auto [x1, y1] = b;
    const int dx = std::abs(x1 - x);
    const int dy = -std::abs(y1 - y);
    const int sx = x < x1 ? 1 : -1;
    const int sy = y < y1 ? 1 : -1;
    int error = dx + dy;
    std::vector<Pixel> pixels;

    for (;;) {
        pixels.emplace_back(x, y);
        if (x == x1 && y == y1) break;

        const int decision = 2 * error;
        if (decision >= dy) {
            error += dy;
            x += sx;
        }
        if (decision <= dx) {
            error += dx;
            y += sy;
        }
    }
    return pixels;
}

int main() {
    for (auto [x, y] : raster_line({0, 0}, {5, 2})) {
        std::cout << '(' << x << ',' << y << ") ";
    }
    std::cout << '\n';
}
```

Compile with `g++ -std=c++20 -Wall -Wextra line.cpp -o line` and run `./line`.

Expected output:

```text
(0,0) (1,0) (2,1) (3,1) (4,2) (5,2)
```

Notice the two independent conditions. We compute `decision` once before modifying error. If both tests pass, both coordinates advance, creating a diagonal neighbour. Replacing the second `if` with `else if` changes the algorithm. Think of this as a tiny state machine rather than a series of unrelated arithmetic expressions.

## What happens at the edges?

Horizontal and vertical lines should contain no unnecessary changes along the stationary axis. A line whose endpoints coincide must contain exactly one pixel. Negative coordinate values are valid mathematically, but a paint application's drawing buffer must clip or discard coordinates outside the image. The traversal should not write directly into an unchecked buffer.

An exact tie means two candidate pixels are equally reasonable. The chosen comparison operators determine which gets picked. Reversing the endpoints does not necessarily produce the identical set of pixels on ties. If an application needs symmetric output, specify a canonical ordering and reverse only the returned sequence when necessary. Do not assume that all mathematically reasonable conventions are identical.

The code uses signed integer arithmetic for clarity. It assumes modest image coordinates: subtracting arbitrary signed coordinates or doubling an unusually large error could overflow. Production code must validate bounds or use a wider checked arithmetic representation. Returning every pixel allocates memory proportional to line length; for drawing, a callback or iterator-based interface could reduce temporary allocation.

## A related idea: cell-boundary walking

The classic Amanatides and Woo paper describes traversal through a uniform spatial grid. It is a different algorithm because the state tracks which cell boundary the ideal geometric line reaches next. One way to visualize that distinction is to overlay translucent graph paper on a digital illustration. Bresenham chooses a representative pixel; boundary walking records successive regions.

The paper is worth recognizing in depth because it illustrates incremental decision-making: compute initial state, update by constant increments, and avoid recalculating the entire problem. However, the rasterization example above is sufficient for this lesson's implementation. Keep each algorithm's output contract explicit.

## Retrieval prompts

1. Why would switching the second conditional to an `else if` make certain line directions behave differently?
2. Why is a visually acceptable line not necessarily the set of every cell touched by the continuous line?

Pause and answer before looking below.

### Answers

1. Independent decisions allow x and y to advance together. An `else if` suppresses the y movement whenever the x condition passes, changing the path.
2. Rasterization intentionally selects representative pixels to approximate geometry. Boundary traversal has a different inclusion rule, particularly at edges and corners.

## References

- J. E. Bresenham, [Algorithm for computer control of a digital plotter](https://doi.org/10.1147/sj.41.0025), IBM Systems Journal, 1965.
- John Amanatides and Andrew Woo, [A Fast Voxel Traversal Algorithm for Ray Tracing](https://www.eecs.yorku.ca/~amana/research/grid.pdf), original paper, 1987 (for the distinction between rasterization and cell traversal).
- University of Texas at Austin, [Computer graphics: Rasterization lecture](https://www.cs.utexas.edu/~bajaj/graphics2012/cs354/lectures/lect02.pdf).

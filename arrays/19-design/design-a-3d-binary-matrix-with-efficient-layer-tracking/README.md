# Design a 3D Binary Matrix with Efficient Layer Tracking

**Difficulty:** Medium · **Source:** [LeetCode 3391](https://leetcode.com/problems/design-a-3d-binary-matrix-with-efficient-layer-tracking/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Design an `n x n x n` binary matrix with `set_cell(x, y, z)`, `unset_cell(x, y, z)` and `largest_matrix()`: the layer `x` with most ones (ties: largest `x`).

## Example

```text
operations: ["Matrix3D", "set_cell", "largest_matrix", "set_cell", "largest_matrix", "set_cell", "largest_matrix"]
arguments:  [[3], [0, 0, 0], [], [1, 1, 2], [], [0, 0, 1], []]
results:    [null, null, 0, null, 1, null, 0]
```

## Approach

Keep a **count per layer** and a max-heap with lazy deletion.

## Complexity

- Time: O(log n) amortised
- Space: O(n + ones)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

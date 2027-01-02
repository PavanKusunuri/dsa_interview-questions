# Dot Product of Two Sparse Vectors

**Difficulty:** Medium · **Source:** [LeetCode 1570](https://leetcode.com/problems/dot-product-of-two-sparse-vectors/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Design a sparse vector that stores itself compactly and computes `dot_product(other)`.

## Example

```text
operations: ["SparseVector", "dot_product"]
arguments:  [[[1, 0, 0, 2, 3]], [[0, 3, 0, 4, 0]]]
results:    [null, 8]
```

## Approach

Keep only **non-zero entries in a map** and walk the smaller one.

## Complexity

- Time: O(min(k1, k2)) per product
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

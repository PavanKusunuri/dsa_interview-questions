# Range Sum Query 2D - Mutable

**Difficulty:** Medium · **Source:** [LeetCode 308](https://leetcode.com/problems/range-sum-query-2d-mutable/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Design a matrix supporting `update(row, col, val)` and `sum_region(row1, col1, row2, col2)`.

## Example

```text
operations: ["NumMatrix", "sum_region", "update", "sum_region"]
arguments:  [[[[3, 0, 1, 4, 2], [5, 6, 3, 2, 1], [1, 2, 0, 1, 5], [4, 1, 0, 1, 7], [1, 0, 3, 0, 5]]], [2, 1, 4, 3], [3, 2, 2], [2, 1, 4, 3]]
results:    [null, 8, null, 10]
```

## Approach

A **2D Fenwick tree** of the values.

## Complexity

- Time: O(log m log n) per call
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

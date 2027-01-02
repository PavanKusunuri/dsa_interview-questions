# Range Sum Query 2D - Immutable

**Difficulty:** Medium · **Source:** [LeetCode 304](https://leetcode.com/problems/range-sum-query-2d-immutable/)

## Problem

Answer many rectangle-sum queries on a fixed matrix in constant time.

## Example

```text
operations: ["NumMatrix", "sum_region", "sum_region", "sum_region"]
arguments:  [[[[3, 0, 1, 4, 2], [5, 6, 3, 2, 1], [1, 2, 0, 1, 5], [4, 1, 0, 1, 7], [1, 0, 3, 0, 5]]], [2, 1, 4, 3], [1, 1, 2, 2], [1, 2, 2, 4]]
results:    [null, 8, 11, 12]
```

## Approach

A **2D prefix sum** table; each query is four lookups by inclusion and exclusion.

## Complexity

- Time: O(mn) build, O(1) per query
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Range Sum Query - Immutable

**Difficulty:** Easy · **Source:** [LeetCode 303](https://leetcode.com/problems/range-sum-query-immutable/)

## Problem

Answer many range-sum queries on a fixed array.

## Example

```text
operations: ["NumArray", "sum_range", "sum_range", "sum_range"]
arguments:  [[[-2, 0, 3, -5, 2, -1]], [0, 2], [2, 5], [0, 5]]
results:    [null, 1, -1, -3]
```

## Approach

Precompute **prefix sums**; a range is the difference of two.

## Complexity

- Time: O(n) build, O(1) per query
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

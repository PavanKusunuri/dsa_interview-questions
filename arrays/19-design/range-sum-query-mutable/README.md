# Range Sum Query - Mutable

**Difficulty:** Medium · **Source:** [LeetCode 307](https://leetcode.com/problems/range-sum-query-mutable/)

## Problem

Range sums over an array whose elements can be updated.

## Example

```text
operations: ["NumArray", "sum_range", "update", "sum_range"]
arguments:  [[[1, 3, 5]], [0, 2], [1, 2], [0, 2]]
results:    [null, 9, null, 8]
```

## Approach

A **Fenwick tree** does both update and prefix sum in logarithmic time.

## Complexity

- Time: O(log n) per call
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

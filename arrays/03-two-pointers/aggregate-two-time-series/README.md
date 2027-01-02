# Aggregate Two Time Series

**Difficulty:** Medium · **Source:** [LeetCode 4001](https://leetcode.com/problems/aggregate-two-time-series/)

## Problem

Add two time series, filling gaps with each series' next value.

## Example

```text
input:  [[1, 3], [4, 1]], [[2, 2], [5, 2]]
output: [[1, 5], [2, 3], [4, 3], [5, 2]]
```

## Approach

**Merge with two pointers**: the pointer already sits on the next value.

## Complexity

- Time: O(n + m)
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

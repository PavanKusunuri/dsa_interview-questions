# Minimum Falling Path Sum II

**Difficulty:** Hard · **Source:** [LeetCode 1289](https://leetcode.com/problems/minimum-falling-path-sum-ii/)

## Problem

Minimum falling path where consecutive rows must use different columns.

## Example

```text
input:  [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
output: 13
```

## Approach

Only the **two smallest** totals of the previous row are ever needed.

## Complexity

- Time: O(n^2 log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

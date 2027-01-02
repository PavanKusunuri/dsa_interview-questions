# Filter Occupied Intervals

**Difficulty:** Medium · **Source:** [LeetCode 3975](https://leetcode.com/problems/filter-occupied-intervals/)

## Problem

Merge busy intervals and cut out a free window.

## Example

```text
input:  [[2, 6], [4, 8], [10, 10], [10, 12], [14, 16]], 7, 11
output: [[2, 6], [12, 12], [14, 16]]
```

## Approach

**Sort and merge** (touching counts), then keep what lies outside the free window.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

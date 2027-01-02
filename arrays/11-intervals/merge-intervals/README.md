# Merge Intervals

**Difficulty:** Medium · **Source:** [LeetCode 56](https://leetcode.com/problems/merge-intervals/)

## Problem

Merge all overlapping intervals.

## Example

```text
input:  [[1, 3], [2, 6], [8, 10], [15, 18]]
output: [[1, 6], [8, 10], [15, 18]]
```

## Approach

**Sort by start**; each interval either extends the last merged one or begins a new one.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

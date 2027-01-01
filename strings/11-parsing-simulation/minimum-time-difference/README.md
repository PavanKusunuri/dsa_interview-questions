# Minimum Time Difference

**Difficulty:** Medium · **Source:** [LeetCode 539](https://leetcode.com/problems/minimum-time-difference/)

## Problem

Find the smallest difference in minutes between any two 24-hour times.

## Example

```text
input:  ["23:59", "00:00"]
output: 1
```

## Approach

Convert to minutes, sort, and compare neighbours, **including the wrap-around** from the last time to the first.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

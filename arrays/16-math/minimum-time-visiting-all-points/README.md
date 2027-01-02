# Minimum Time Visiting All Points

**Difficulty:** Easy · **Source:** [LeetCode 1266](https://leetcode.com/problems/minimum-time-visiting-all-points/)

## Problem

Fewest seconds to visit points in order, moving straight or diagonally.

## Example

```text
input:  [[1, 1], [3, 4], [-1, 0]]
output: 7
```

## Approach

Each leg takes the **larger of the horizontal and vertical distances**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

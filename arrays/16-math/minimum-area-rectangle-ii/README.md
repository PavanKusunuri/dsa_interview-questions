# Minimum Area Rectangle II

**Difficulty:** Medium · **Source:** [LeetCode 963](https://leetcode.com/problems/minimum-area-rectangle-ii/)

## Problem

Smallest rectangle of any orientation formed by the points, or 0.

## Example

```text
input:  [[1, 2], [2, 1], [1, 0], [0, 1]]
output: 2.0
```

## Approach

Two segments are diagonals of a rectangle when they share a **midpoint and length**.

## Complexity

- Time: O(n^2 * group)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Minimum Area Rectangle

**Difficulty:** Medium · **Source:** [LeetCode 939](https://leetcode.com/problems/minimum-area-rectangle/)

## Problem

Smallest axis-parallel rectangle formed by the points, or 0.

## Example

```text
input:  [[1, 1], [1, 3], [3, 1], [3, 3], [2, 2]]
output: 4
```

## Approach

Treat every pair of points as a **diagonal** and check that the other two corners exist.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

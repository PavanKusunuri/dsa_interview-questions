# Unique Paths II

**Difficulty:** Medium · **Source:** [LeetCode 63](https://leetcode.com/problems/unique-paths-ii/)

## Problem

Count right-and-down paths through a grid with obstacles.

## Example

```text
input:  [[0, 0, 0], [0, 1, 0], [0, 0, 0]]
output: 2
```

## Approach

One row of DP: ways into a cell are from **above plus from the left**, zero at an obstacle.

## Complexity

- Time: O(m n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

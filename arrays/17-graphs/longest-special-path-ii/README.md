# Longest Special Path II

**Difficulty:** Hard · **Source:** [LeetCode 3486](https://leetcode.com/problems/longest-special-path-ii/)

## Problem

Longest downward path allowing one value to appear twice, and its fewest nodes.

## Example

```text
input:  [[0, 1, 1], [1, 2, 3], [1, 3, 1], [2, 4, 6], [4, 7, 2], [3, 5, 2], [3, 6, 5], [6, 8, 3]], [1, 1, 0, 3, 1, 2, 1, 1, 0]
output: [9, 3]
```

## Approach

DFS carrying **two window bounds**: the latest and second-latest repeat positions.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

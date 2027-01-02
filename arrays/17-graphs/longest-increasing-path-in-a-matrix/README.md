# Longest Increasing Path in a Matrix

**Difficulty:** Hard · **Source:** [LeetCode 329](https://leetcode.com/problems/longest-increasing-path-in-a-matrix/)

## Problem

Length of the longest strictly increasing path moving up, down, left or right.

## Example

```text
input:  [[9, 9, 4], [6, 6, 8], [2, 1, 1]]
output: 4
```

## Approach

Paths cannot cycle, so **memoise** the longest path starting at each cell.

## Complexity

- Time: O(m n)
- Space: O(m n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

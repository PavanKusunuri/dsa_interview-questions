# 01 Matrix

**Difficulty:** Medium · **Source:** [LeetCode 542](https://leetcode.com/problems/01-matrix/)

## Problem

Distance from every cell to the nearest zero.

## Example

```text
input:  [[0, 0, 0], [0, 1, 0], [0, 0, 0]]
output: [[0, 0, 0], [0, 1, 0], [0, 0, 0]]
```

## Approach

**Multi-source BFS** starting from all zeros at once.

## Complexity

- Time: O(m n)
- Space: O(m n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

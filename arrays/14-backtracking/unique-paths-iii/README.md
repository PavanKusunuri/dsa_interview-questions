# Unique Paths III

**Difficulty:** Hard · **Source:** [LeetCode 980](https://leetcode.com/problems/unique-paths-iii/)

## Problem

Count walks from start to end that visit every open square exactly once.

## Example

```text
input:  [[1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 2, -1]]
output: 2
```

## Approach

**Backtracking DFS**, counting how many squares are still unvisited.

## Complexity

- Time: O(3^(mn))
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

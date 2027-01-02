# Shortest Distance from All Buildings

**Difficulty:** Hard · **Source:** [LeetCode 317](https://leetcode.com/problems/shortest-distance-from-all-buildings/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

In a grid of empty land `0`, buildings `1` and obstacles `2`, find the empty cell with the smallest total walking distance to all buildings, or `-1`.

## Example

```text
input:  [[1, 0, 2, 0, 1], [0, 0, 0, 0, 0], [0, 0, 1, 0, 0]]
output: 7
```

## Approach

**BFS from every building**, adding distances and counting how many buildings reach each cell.

## Complexity

- Time: O(b mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

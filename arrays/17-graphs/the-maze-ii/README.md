# The Maze II

**Difficulty:** Medium · **Source:** [LeetCode 505](https://leetcode.com/problems/the-maze-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A ball in a maze rolls until it hits a wall. Return the shortest distance it travels to **stop** at the destination, or `-1`.

## Example

```text
input:  [[0, 0, 1, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 1, 0], [1, 1, 0, 1, 1], [0, 0, 0, 0, 0]], [0, 4], [4, 4]
output: 12
```

## Approach

**Dijkstra over stopping points**, with roll length as edge weight.

## Complexity

- Time: O(mn (m + n) log(mn))
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Shortest Path in a Hidden Grid

**Difficulty:** Medium · **Source:** [LeetCode 1778](https://leetcode.com/problems/shortest-path-in-a-hidden-grid/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A robot in an unseen grid can only ask `can_move(direction)`, `move(direction)` and `is_target()`. Return the shortest distance to the target, or `-1`.

## Example

```text
input:  [[1, 2], [-1, 0]]
output: 2
```

## Approach

**DFS with backtracking** to map the reachable cells, then BFS on the map.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

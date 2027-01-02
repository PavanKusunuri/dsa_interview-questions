# Minimum Path Cost in a Hidden Grid

**Difficulty:** Medium · **Source:** [LeetCode 1810](https://leetcode.com/problems/minimum-path-cost-in-a-hidden-grid/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A robot in an unseen weighted grid: `move(direction)` returns the cost of the cell entered. Return the minimum total cost to reach the target, or `-1`.

## Example

```text
input:  {"grid": [[2, 3], [1, 1]], "start": [0, 1], "target": [1, 0]}
output: 2
```

## Approach

**Map by DFS** (recording each cell's cost), then run **Dijkstra**.

## Complexity

- Time: O(mn log(mn))
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

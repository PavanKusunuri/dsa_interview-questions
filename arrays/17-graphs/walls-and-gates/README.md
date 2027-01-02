# Walls and Gates

**Difficulty:** Medium · **Source:** [LeetCode 286](https://leetcode.com/problems/walls-and-gates/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Fill each empty room (`2147483647`) with its distance to the nearest gate (`0`); walls are `-1`. Edit the grid in place.

## Example

```text
input:      [[2147483647, -1, 0, 2147483647], [2147483647, 2147483647, 2147483647, -1], [2147483647, -1, 2147483647, -1], [0, -1, 2147483647, 2147483647]]
after call: [[3, -1, 0, 1], [2, 2, 1, -1], [1, -1, 2, -1], [0, -1, 3, 4]]
```

## Approach

**Multi-source BFS** from every gate at once.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

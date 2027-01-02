# The Maze

**Difficulty:** Medium · **Source:** [LeetCode 490](https://leetcode.com/problems/the-maze/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A ball in a maze rolls until it hits a wall. Can it **stop** at the destination?

## Example

```text
input:  [[0, 0, 1, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 1, 0], [1, 1, 0, 1, 1], [0, 0, 0, 0, 0]], [0, 4], [4, 4]
output: true
```

## Approach

Search over **stopping points** only.

## Complexity

- Time: O(mn (m + n))
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

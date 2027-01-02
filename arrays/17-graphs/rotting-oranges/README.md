# Rotting Oranges

**Difficulty:** Medium · **Source:** [LeetCode 994](https://leetcode.com/problems/rotting-oranges/)

## Problem

Minutes until rot spreads to every fresh orange, or -1.

## Example

```text
input:  [[2, 1, 1], [1, 1, 0], [0, 1, 1]]
output: 4
```

## Approach

**Multi-source BFS** from all rotten oranges at once, one minute per layer.

## Complexity

- Time: O(m n)
- Space: O(m n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

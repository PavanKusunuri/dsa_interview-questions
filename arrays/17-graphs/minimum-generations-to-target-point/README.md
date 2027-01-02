# Minimum Generations to Target Point

**Difficulty:** Medium · **Source:** [LeetCode 3923](https://leetcode.com/problems/minimum-generations-to-target-point/)

## Problem

Generations of pairwise midpoints needed to reach a target point.

## Example

```text
input:  [[0, 0, 0], [6, 6, 6]], [3, 3, 3]
output: 1
```

## Approach

The grid has only 343 points: **simulate each generation** until nothing new appears.

## Complexity

- Time: O(g * P^2)
- Space: O(P)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

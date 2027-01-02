# Minimum Moves to Reach Target with Rotations

**Difficulty:** Hard · **Source:** [LeetCode 1210](https://leetcode.com/problems/minimum-moves-to-reach-target-with-rotations/)

## Problem

Fewest moves for a two-cell snake to reach the bottom-right corner.

## Example

```text
input:  [[0, 0, 0, 0, 0, 1], [1, 1, 0, 0, 1, 0], [0, 0, 0, 0, 1, 1], [0, 0, 1, 0, 1, 0], [0, 1, 1, 0, 0, 0], [0, 1, 1, 0, 0, 0]]
output: 11
```

## Approach

**BFS over (tail cell, orientation)**, generating the move right, move down and rotate options.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Minimum Moves to Move a Box to Their Target Location

**Difficulty:** Hard · **Source:** [LeetCode 1263](https://leetcode.com/problems/minimum-moves-to-move-a-box-to-their-target-location/)

## Problem

Fewest pushes to move a box to the target in a warehouse.

## Example

```text
input:  [["#", "#", "#", "#", "#", "#"], ["#", "T", "#", "#", "#", "#"], ["#", ".", ".", "B", ".", "#"], ["#", ".", "#", "#", ".", "#"], ["#", ".", ".", ".", "S", "#...
output: 3
```

## Approach

**0-1 BFS over (box, player)**: walking costs 0 and pushing costs 1.

## Complexity

- Time: O((mn)^2)
- Space: O((mn)^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

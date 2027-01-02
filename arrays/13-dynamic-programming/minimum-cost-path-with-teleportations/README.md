# Minimum Cost Path with Teleportations

**Difficulty:** Hard · **Source:** [LeetCode 3651](https://leetcode.com/problems/minimum-cost-path-with-teleportations/)

## Problem

Cheapest path with right/down moves and a few free teleports to smaller values.

## Example

```text
input:  [[1, 3, 3], [2, 5, 4], [4, 3, 5]], 2
output: 7
```

## Approach

Layer the DP by teleports used; a **suffix minimum over cell values** gives the best teleport into each cell.

## Complexity

- Time: O(k (mn + V))
- Space: O(mn + V)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

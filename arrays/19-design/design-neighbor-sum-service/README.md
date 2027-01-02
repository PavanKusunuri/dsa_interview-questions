# Design Neighbor Sum Service

**Difficulty:** Easy · **Source:** [LeetCode 3242](https://leetcode.com/problems/design-neighbor-sum-service/)

## Problem

A grid that reports the sum of a value's side or diagonal neighbours.

## Example

```text
operations: ["NeighborSum", "adjacent_sum", "adjacent_sum", "diagonal_sum", "diagonal_sum"]
arguments:  [[[[0, 1, 2], [3, 4, 5], [6, 7, 8]]], [1], [4], [4], [8]]
results:    [null, 6, 16, 16, 4]
```

## Approach

**Precompute each value's position**, then add the neighbours that are inside the grid.

## Complexity

- Time: O(1) per query
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

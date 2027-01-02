# Minimum Time to Visit a Cell In a Grid

**Difficulty:** Hard · **Source:** [LeetCode 2577](https://leetcode.com/problems/minimum-time-to-visit-a-cell-in-a-grid/)

## Problem

Earliest arrival when each cell opens at a given time and you must keep moving.

## Example

```text
input:  [[0, 1, 3, 2], [5, 1, 2, 5], [4, 3, 8, 6]]
output: 7
```

## Approach

**Dijkstra**: you can waste time in pairs of steps, so arrival matches the parity of the next step.

## Complexity

- Time: O(mn log(mn))
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

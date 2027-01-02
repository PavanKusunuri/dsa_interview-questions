# Shortest Bridge

**Difficulty:** Medium · **Source:** [LeetCode 934](https://leetcode.com/problems/shortest-bridge/)

## Problem

Fewest water cells to flip to join the two islands.

## Example

```text
input:  [[0, 1], [1, 0]]
output: 1
```

## Approach

**DFS** to collect one whole island, then **BFS** outward until the other is touched.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

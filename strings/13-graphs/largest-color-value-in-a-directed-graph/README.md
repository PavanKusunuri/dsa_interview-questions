# Largest Color Value in a Directed Graph

**Difficulty:** Hard · **Source:** [LeetCode 1857](https://leetcode.com/problems/largest-color-value-in-a-directed-graph/)

## Problem

Each node has a colour. Find the most nodes of one colour on any path, or -1 if there is a cycle.

## Example

```text
input:  "abaca", [[0, 1], [0, 2], [2, 3], [3, 4]]
output: 3
```

## Approach

**Topological order** DP: each node keeps, for all 26 colours, the best count on a path ending there. If not every node is processed, there is a cycle.

## Complexity

- Time: O(26 * (n + e))
- Space: O(26 * n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

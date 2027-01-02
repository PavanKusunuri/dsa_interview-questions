# Find the Closest Marked Node

**Difficulty:** Medium · **Source:** [LeetCode 2737](https://leetcode.com/problems/find-the-closest-marked-node/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the shortest distance from `s` to any marked node in a directed weighted graph, or `-1`.

## Example

```text
input:  4, [[0, 1, 1], [1, 2, 3], [2, 3, 2], [0, 3, 4]], 0, [2, 3]
output: 4
```

## Approach

**Dijkstra**, stopping at the first marked node.

## Complexity

- Time: O(E log V)
- Space: O(V + E)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

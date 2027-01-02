# Minimum Time to Visit Disappearing Nodes

**Difficulty:** Medium · **Source:** [LeetCode 3112](https://leetcode.com/problems/minimum-time-to-visit-disappearing-nodes/)

## Problem

Shortest times from node 0 when nodes vanish at given moments.

## Example

```text
input:  3, [[0, 1, 2], [1, 2, 1], [0, 2, 4]], [1, 1, 5]
output: [0, -1, 4]
```

## Approach

**Dijkstra**, accepting an arrival only if it beats the node's disappearance.

## Complexity

- Time: O((n + e) log e)
- Space: O(n + e)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

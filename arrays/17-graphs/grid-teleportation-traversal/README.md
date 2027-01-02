# Grid Teleportation Traversal

**Difficulty:** Medium · **Source:** [LeetCode 3552](https://leetcode.com/problems/grid-teleportation-traversal/)

## Problem

Fewest moves through a grid where each portal letter teleports once for free.

## Example

```text
input:  ["A..", ".A.", "..."]
output: 2
```

## Approach

**0-1 BFS**: teleports cost nothing, and a letter's cells are expanded only once.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

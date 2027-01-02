# Shortest Path in a Grid with Obstacles Elimination

**Difficulty:** Hard · **Source:** [LeetCode 1293](https://leetcode.com/problems/shortest-path-in-a-grid-with-obstacles-elimination/)

## Problem

Shortest grid path when up to `k` obstacles may be removed.

## Example

```text
input:  [[0, 0, 0], [1, 1, 0], [0, 0, 0], [0, 1, 1], [0, 0, 0]], 1
output: 6
```

## Approach

BFS over cells, remembering the **most removals still available** on arrival; revisit only with more.

## Complexity

- Time: O(mnk)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

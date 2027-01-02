# Coloring A Border

**Difficulty:** Medium · **Source:** [LeetCode 1034](https://leetcode.com/problems/coloring-a-border/)

## Problem

Recolour only the border of the connected region containing a cell.

## Example

```text
input:  [[1, 1], [1, 2]], 0, 0, 3
output: [[3, 3], [3, 2]]
```

## Approach

**Flood the region**, collect the cells with fewer than four same-region neighbours, then paint them.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

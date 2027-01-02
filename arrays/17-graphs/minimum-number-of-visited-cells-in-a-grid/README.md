# Minimum Number of Visited Cells in a Grid

**Difficulty:** Hard · **Source:** [LeetCode 2617](https://leetcode.com/problems/minimum-number-of-visited-cells-in-a-grid/)

## Problem

Fewest cells visited jumping right or down, up to the cell's value.

## Example

```text
input:  [[3, 4, 2, 1], [4, 2, 3, 1], [2, 1, 0, 0], [2, 4, 0, 0]]
output: 4
```

## Approach

BFS, with a **"next unvisited" pointer per row and column** so each cell is scanned only once.

## Complexity

- Time: O(mn log(mn))
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

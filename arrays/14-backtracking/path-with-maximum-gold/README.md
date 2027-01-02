# Path with Maximum Gold

**Difficulty:** Medium · **Source:** [LeetCode 1219](https://leetcode.com/problems/path-with-maximum-gold/)

## Problem

Most gold on a path that never revisits a cell or enters an empty one.

## Example

```text
input:  [[0, 6, 0], [5, 8, 7], [0, 9, 0]]
output: 24
```

## Approach

**Backtracking** from every gold cell, temporarily emptying visited cells.

## Complexity

- Time: O(g * 3^g) for g gold cells
- Space: O(g)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

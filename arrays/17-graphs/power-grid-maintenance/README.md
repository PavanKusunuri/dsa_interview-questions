# Power Grid Maintenance

**Difficulty:** Medium · **Source:** [LeetCode 3607](https://leetcode.com/problems/power-grid-maintenance/)

## Problem

Answer maintenance checks with the smallest online station of the same grid.

## Example

```text
input:  5, [[1, 2], [2, 3], [3, 4], [4, 5]], [[1, 3], [2, 1], [1, 1], [2, 2], [1, 2]]
output: [3, 2, 3]
```

## Approach

**Union-find** the grids; each grid's sorted ids get a pointer that only moves forward.

## Complexity

- Time: O((c + n + q) α)
- Space: O(c)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

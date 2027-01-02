# Count Unguarded Cells in the Grid

**Difficulty:** Medium · **Source:** [LeetCode 2257](https://leetcode.com/problems/count-unguarded-cells-in-the-grid/)

## Problem

Count empty cells that no guard can see.

## Example

```text
input:  4, 6, [[0, 0], [1, 1], [2, 3]], [[0, 1], [2, 2], [1, 4]]
output: 7
```

## Approach

**Cast four rays from each guard**, stopping at walls and other guards.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

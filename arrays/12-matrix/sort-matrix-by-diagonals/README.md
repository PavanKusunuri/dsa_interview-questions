# Sort Matrix by Diagonals

**Difficulty:** Medium · **Source:** [LeetCode 3446](https://leetcode.com/problems/sort-matrix-by-diagonals/)

## Problem

Sort each diagonal, descending in the lower half and ascending in the upper.

## Example

```text
input:  [[1, 7, 3], [9, 8, 2], [4, 5, 6]]
output: [[8, 2, 3], [9, 6, 7], [4, 5, 1]]
```

## Approach

**Collect each diagonal**, sort it by its side, and write it back.

## Complexity

- Time: O(n^2 log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

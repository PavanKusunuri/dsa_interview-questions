# Sort the Matrix Diagonally

**Difficulty:** Medium · **Source:** [LeetCode 1329](https://leetcode.com/problems/sort-the-matrix-diagonally/)

## Problem

Sort every top-left to bottom-right diagonal.

## Example

```text
input:  [[3, 3, 1, 1], [2, 2, 1, 2], [1, 1, 1, 2]]
output: [[1, 1, 1, 1], [1, 2, 2, 2], [1, 2, 3, 3]]
```

## Approach

Cells on a diagonal share **`r - c`**: collect, sort and write back.

## Complexity

- Time: O(mn log min(m, n))
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

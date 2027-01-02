# Difference Between Ones and Zeros in Row and Column

**Difficulty:** Medium · **Source:** [LeetCode 2482](https://leetcode.com/problems/difference-between-ones-and-zeros-in-row-and-column/)

## Problem

For each cell, ones minus zeros in its row and column.

## Example

```text
input:  [[0, 1, 1], [1, 0, 1], [0, 0, 1]]
output: [[0, 0, 4], [0, 0, 4], [-2, -2, 2]]
```

## Approach

Compute each row's and column's **balance once**.

## Complexity

- Time: O(mn)
- Space: O(m + n) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

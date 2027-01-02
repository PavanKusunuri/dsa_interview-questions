# Valid Sudoku

**Difficulty:** Medium · **Source:** [LeetCode 36](https://leetcode.com/problems/valid-sudoku/)

## Problem

Is the partially filled 9x9 Sudoku board free of repeats in every row, column and box?

## Example

```text
input:  [["5", "3", ".", ".", "7", ".", ".", ".", "."], ["6", ".", ".", "1", "9", "5", ".", ".", "."], [".", "9", "8", ".", ".", ".", ".", "6", "."], ["8", ".", ".",...
output: true
```

## Approach

Record each digit under a key for its **row, column and box**; any key seen twice is a conflict.

## Complexity

- Time: O(81)
- Space: O(81)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

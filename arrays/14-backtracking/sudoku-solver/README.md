# Sudoku Solver

**Difficulty:** Hard · **Source:** [LeetCode 37](https://leetcode.com/problems/sudoku-solver/)

## Problem

Fill a Sudoku board that has exactly one solution, in place.

## Example

```text
input:      [["5", "3", ".", ".", "7", ".", ".", ".", "."], ["6", ".", ".", "1", "9", "5", ".", ".", "."], [".", "9", "8", ".", ".", ".", ".", "6", "."], ["8", ".", ".",...
after call: [["5", "3", "4", "6", "7", "8", "9", "1", "2"], ["6", "7", "2", "1", "9", "5", "3", "4", "8"], ["1", "9", "8", "3", "4", "2", "5", "6", "7"], ["8", "5", "9",...
```

## Approach

Backtrack, always filling the empty cell with the **fewest candidates**, using a bitmask per row, column and box.

## Complexity

- Time: exponential worst case, fast in practice
- Space: O(81)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

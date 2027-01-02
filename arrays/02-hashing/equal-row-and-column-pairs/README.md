# Equal Row and Column Pairs

**Difficulty:** Medium · **Source:** [LeetCode 2352](https://leetcode.com/problems/equal-row-and-column-pairs/)

## Problem

Count (row, column) pairs with identical contents.

## Example

```text
input:  [[3, 2, 1], [1, 7, 6], [2, 7, 7]]
output: 1
```

## Approach

**Count the rows**, then look up each column.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

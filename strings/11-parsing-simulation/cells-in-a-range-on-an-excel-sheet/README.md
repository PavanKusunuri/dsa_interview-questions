# Cells in a Spreadsheet Range

**Difficulty:** Easy · **Source:** [LeetCode 2194](https://leetcode.com/problems/cells-in-a-range-on-an-excel-sheet/)

## Problem

For a range such as `K1:L2`, list the cells column by column.

## Example

```text
input:  "K1:L2"
output: ["K1", "K2", "L1", "L2"]
```

## Approach

Two nested loops over column letters and row numbers.

## Complexity

- Time: O(cells)
- Space: O(cells)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Design a Simple Spreadsheet

**Difficulty:** Medium · **Source:** [LeetCode 3484](https://leetcode.com/problems/design-spreadsheet/)

## Problem

Set and reset cells, and evaluate formulas `=X+Y` where each side is a number or a cell.

## Example

```text
operations: ["Spreadsheet", "get_value", "set_cell", "get_value", "set_cell", "get_value", "reset_cell", "get_value"]
arguments:  [[3], ["=5+7"], ["A1", 10], ["=A1+6"], ["B2", 15], ["=A1+B2"], ["A1"], ["=A1+B2"]]
results:    [null, 12, null, 16, null, 25, null, 15]
```

## Approach

Store only the cells that were set; everything else is 0.

## Complexity

- Time: O(1) per operation
- Space: O(cells set)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Spreadsheet with Live Sum Formulas

**Difficulty:** Hard · **Source:** [LeetCode 631](https://leetcode.com/problems/design-excel-sum-formula/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Support setting a cell, reading it, and a sum formula over cells and ranges that stays up to date.

## Example

```text
operations: ["Excel", "set", "sum", "set", "get"]
arguments:  [[3, "C"], [1, "A", 2], [3, "C", ["A1", "A1:B2"]], [2, "B", 2], [3, "C"]]
results:    [null, null, 4, null, 6]
```

## Approach

A cell holds either a number or a **count of referenced cells**. Reading a formula adds up its references recursively, remembering values already computed during that read.

## Complexity

- Time: O(cells referenced) per read
- Space: O(cells * references)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Excel Sheet Column Title

**Difficulty:** Easy · **Source:** [LeetCode 168](https://leetcode.com/problems/excel-sheet-column-title/)

## Problem

Convert a column number to its title.

## Example

```text
input:  1
output: "A"
```

## Approach

Base 26 **without a zero digit**: subtract 1 before each division so the remainder maps to 0..25.

## Complexity

- Time: O(log n)
- Space: O(log n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

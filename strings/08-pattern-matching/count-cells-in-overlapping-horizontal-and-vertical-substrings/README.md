# Cells in Both Row-Wise and Column-Wise Matches

**Difficulty:** Medium · **Source:** [LeetCode 3529](https://leetcode.com/problems/count-cells-in-overlapping-horizontal-and-vertical-substrings/)

## Problem

Read the grid row by row and column by column as two long strings. Count cells covered by a pattern match in both.

## Example

```text
input:  [["a", "a", "c", "c"], ["b", "b", "b", "c"], ["a", "a", "b", "a"], ["c", "a", "a", "c"], ["a", "a", "b", "a"]], "abaca"
output: 1
```

## Approach

Find matches with **KMP**, mark covered positions with a difference array, and intersect the two marks.

## Complexity

- Time: O(m * n + len(pattern))
- Space: O(m * n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

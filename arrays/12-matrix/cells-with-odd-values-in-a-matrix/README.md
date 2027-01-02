# Cells with Odd Values in a Matrix

**Difficulty:** Easy · **Source:** [LeetCode 1252](https://leetcode.com/problems/cells-with-odd-values-in-a-matrix/)

## Problem

After incrementing whole rows and columns, how many cells are odd?

## Example

```text
input:  2, 3, [[0, 1], [1, 1]]
output: 6
```

## Approach

Only the **parity of each row and column** matters; a cell is odd when they differ.

## Complexity

- Time: O(k + m + n)
- Space: O(m + n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Minimum Operations to Make Columns Strictly Increasing

**Difficulty:** Easy · **Source:** [LeetCode 3402](https://leetcode.com/problems/minimum-operations-to-make-columns-strictly-increasing/)

## Problem

Fewest increments to make every column strictly increasing.

## Example

```text
input:  [[3, 2], [1, 3], [3, 4], [0, 1]]
output: 15
```

## Approach

Down each column, **raise each cell just above the previous one**.

## Complexity

- Time: O(mn)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Modify the Matrix

**Difficulty:** Easy · **Source:** [LeetCode 3033](https://leetcode.com/problems/modify-the-matrix/)

## Problem

Replace every `-1` with the maximum of its column.

## Example

```text
input:  [[1, 2, -1], [4, -1, 6], [7, 8, 9]]
output: [[1, 2, 9], [4, 8, 6], [7, 8, 9]]
```

## Approach

**Take each column's maximum** once.

## Complexity

- Time: O(mn)
- Space: O(n) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Toeplitz Matrix

**Difficulty:** Easy · **Source:** [LeetCode 766](https://leetcode.com/problems/toeplitz-matrix/)

## Problem

Is every top-left to bottom-right diagonal constant?

## Example

```text
input:  [[1, 2, 3, 4], [5, 1, 2, 3], [9, 5, 1, 2]]
output: true
```

## Approach

Each row must equal the previous row **shifted right by one**.

## Complexity

- Time: O(mn)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

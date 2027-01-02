# Largest Local Values in a Matrix

**Difficulty:** Easy · **Source:** [LeetCode 2373](https://leetcode.com/problems/largest-local-values-in-a-matrix/)

## Problem

Largest value in every 3x3 window.

## Example

```text
input:  [[9, 9, 8, 1], [5, 6, 2, 6], [8, 2, 6, 4], [6, 2, 2, 2]]
output: [[9, 9], [8, 6]]
```

## Approach

The window is tiny: **take the maximum of its nine cells**.

## Complexity

- Time: O(n^2)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

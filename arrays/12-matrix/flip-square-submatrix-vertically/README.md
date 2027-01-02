# Flip Square Submatrix Vertically

**Difficulty:** Easy · **Source:** [LeetCode 3643](https://leetcode.com/problems/flip-square-submatrix-vertically/)

## Problem

Flip a square block of a matrix upside down.

## Example

```text
input:  [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]], 1, 0, 3
output: [[1, 2, 3, 4], [13, 14, 15, 8], [9, 10, 11, 12], [5, 6, 7, 16]]
```

## Approach

**Swap rows inside the block** from both ends.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

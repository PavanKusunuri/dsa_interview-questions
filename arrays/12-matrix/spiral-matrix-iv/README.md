# Spiral Matrix IV

**Difficulty:** Medium · **Source:** [LeetCode 2326](https://leetcode.com/problems/spiral-matrix-iv/)

## Problem

Write a linked list into a matrix in spiral order.

## Example

```text
input:  3, 5, [3, 0, 2, 6, 8, 1, 7, 9, 4, 2, 5, 5, 0]
output: [[3, 0, 2, 6, 8], [5, 0, -1, -1, 1], [5, 2, 4, 9, 7]]
```

## Approach

Walk the spiral, **turning right** when the next cell is outside or already filled.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

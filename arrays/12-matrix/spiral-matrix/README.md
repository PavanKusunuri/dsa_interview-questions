# Spiral Matrix

**Difficulty:** Medium · **Source:** [LeetCode 54](https://leetcode.com/problems/spiral-matrix/)

## Problem

Return the matrix elements in spiral order.

## Example

```text
input:  [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
output: [1, 2, 3, 6, 9, 8, 7, 4, 5]
```

## Approach

Keep four **boundaries** and peel one side at a time, shrinking as you go.

## Complexity

- Time: O(m n)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

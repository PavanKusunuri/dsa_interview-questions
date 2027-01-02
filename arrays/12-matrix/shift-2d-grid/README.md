# Shift 2D Grid

**Difficulty:** Easy · **Source:** [LeetCode 1260](https://leetcode.com/problems/shift-2d-grid/)

## Problem

Shift every grid element forward `k` positions in row-major order.

## Example

```text
input:  [[1, 2, 3], [4, 5, 6], [7, 8, 9]], 1
output: [[9, 1, 2], [3, 4, 5], [6, 7, 8]]
```

## Approach

**Flatten, rotate, and cut** back into rows.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

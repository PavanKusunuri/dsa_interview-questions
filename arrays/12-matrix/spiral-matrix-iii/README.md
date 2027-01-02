# Spiral Matrix III

**Difficulty:** Medium · **Source:** [LeetCode 885](https://leetcode.com/problems/spiral-matrix-iii/)

## Problem

Visit every cell of a grid by spiralling outward from a start cell.

## Example

```text
input:  1, 4, 0, 0
output: [[0, 0], [0, 1], [0, 2], [0, 3]]
```

## Approach

Walk with **side lengths 1, 1, 2, 2, 3, 3, ...** and keep the positions that fall inside the grid.

## Complexity

- Time: O(max(rows, cols)^2)
- Space: O(rows * cols)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

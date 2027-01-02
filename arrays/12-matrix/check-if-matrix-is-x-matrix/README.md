# Check if Matrix Is X-Matrix

**Difficulty:** Easy · **Source:** [LeetCode 2319](https://leetcode.com/problems/check-if-matrix-is-x-matrix/)

## Problem

Is the grid non-zero exactly on its two diagonals?

## Example

```text
input:  [[2, 0, 0, 1], [0, 3, 1, 0], [0, 5, 2, 0], [4, 0, 0, 2]]
output: true
```

## Approach

A cell must be non-zero **if and only if** it lies on a diagonal.

## Complexity

- Time: O(n^2)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

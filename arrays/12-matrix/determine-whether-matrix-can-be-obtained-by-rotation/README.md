# Determine Whether Matrix Can Be Obtained By Rotation

**Difficulty:** Easy · **Source:** [LeetCode 1886](https://leetcode.com/problems/determine-whether-matrix-can-be-obtained-by-rotation/)

## Problem

Can rotating one matrix by quarter turns give the other?

## Example

```text
input:  [[0, 1], [1, 0]], [[1, 0], [0, 1]]
output: true
```

## Approach

**Try all four rotations**; one turn is transpose of the reversed rows.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

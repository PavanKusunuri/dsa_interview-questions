# Largest Local Values in a Matrix II

**Difficulty:** Medium · **Source:** [LeetCode 3933](https://leetcode.com/problems/largest-local-values-in-a-matrix-ii/)

## Problem

Count cells that are at least as large as everything within their own radius.

## Example

```text
input:  [[0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 2, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0,...
output: 1
```

## Approach

For each value, a **2D prefix sum of larger cells** checks the square; then discount its corners.

## Complexity

- Time: O(V nm)
- Space: O(nm)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Largest Submatrix With Rearrangements

**Difficulty:** Medium · **Source:** [LeetCode 1727](https://leetcode.com/problems/largest-submatrix-with-rearrangements/)

## Problem

Largest all-ones rectangle when columns may be reordered.

## Example

```text
input:  [[0, 0, 1], [1, 1, 1], [1, 0, 1]]
output: 4
```

## Approach

Compute the **height of ones** above each cell, then sort each row's heights in descending order.

## Complexity

- Time: O(mn log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

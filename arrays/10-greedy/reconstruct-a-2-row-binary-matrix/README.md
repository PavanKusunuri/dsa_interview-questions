# Reconstruct a 2-Row Binary Matrix

**Difficulty:** Medium · **Source:** [LeetCode 1253](https://leetcode.com/problems/reconstruct-a-2-row-binary-matrix/)

## Problem

Build a two-row binary matrix with given row sums and column sums.

## Example

```text
input:  2, 1, [1, 1, 1]
output: [[1, 1, 0], [0, 0, 1]]
```

## Approach

Columns with sum 2 take both rows; give each sum-1 column to the **upper row while it still needs ones**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Minimum Operations to Make the Array K-Increasing

**Difficulty:** Hard · **Source:** [LeetCode 2111](https://leetcode.com/problems/minimum-operations-to-make-the-array-k-increasing/)

## Problem

Fewest changes so every chain of step `k` is non-decreasing.

## Example

```text
input:  [5, 4, 3, 2, 1], 1
output: 4
```

## Approach

Each chain is independent: keep its **longest non-decreasing subsequence** and change the rest.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

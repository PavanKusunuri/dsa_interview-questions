# Restore the Array

**Difficulty:** Hard · **Source:** [LeetCode 1416](https://leetcode.com/problems/restore-the-array/)

## Problem

Digits were concatenated from integers in `[1, k]` with no spaces. Count the possible arrays, modulo 1e9+7.

## Example

```text
input:  "1000", 10000
output: 1
```

## Approach

`dp[i]` counts ways for the suffix from `i`. Try every first number while it stays within `k`; it cannot start with 0.

## Complexity

- Time: O(n * log k)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

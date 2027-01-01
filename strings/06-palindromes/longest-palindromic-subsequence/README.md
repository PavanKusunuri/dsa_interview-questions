# Longest Palindromic Subsequence

**Difficulty:** Medium · **Source:** [LeetCode 516](https://leetcode.com/problems/longest-palindromic-subsequence/)

## Problem

Find the length of the longest palindromic **subsequence**.

## Example

```text
input:  "bbbab"
output: 4
```

## Approach

`dp[i][j]` is the answer for `s[i..j]`:
- ends match: `dp[i+1][j-1] + 2`
- otherwise: `max(dp[i+1][j], dp[i][j-1])`

Fill `i` from right to left, keeping a single row.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

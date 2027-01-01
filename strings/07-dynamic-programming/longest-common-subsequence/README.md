# Longest Common Subsequence

**Difficulty:** Medium · **Source:** [LeetCode 1143](https://leetcode.com/problems/longest-common-subsequence/)

## Problem

Find the length of the longest subsequence common to both strings. This is the template for most two-string DP.

## Example

```text
input:  "abcde", "ace"
output: 3
```

## Approach

`dp[i][j]` = answer for the first `i` characters of `a` and first `j` of `b`:
- characters match: `dp[i-1][j-1] + 1`
- otherwise: `max(dp[i-1][j], dp[i][j-1])`

Only the previous row is needed.

## Complexity

- Time: O(n * m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

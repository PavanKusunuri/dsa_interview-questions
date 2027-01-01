# Longest Palindromic Subsequence with K Letter Shifts

**Difficulty:** Medium · **Source:** [LeetCode 3472](https://leetcode.com/problems/longest-palindromic-subsequence-after-at-most-k-operations/)

## Problem

Each operation moves a letter one step around the alphabet. Find the longest palindromic subsequence possible with at most `k`.

## Example

```text
input:  "abced", 2
output: 3
```

## Approach

Interval DP with a budget: drop an end, or **match the two ends** by paying their circular distance.

## Complexity

- Time: O(n^2 * k)
- Space: O(n * k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

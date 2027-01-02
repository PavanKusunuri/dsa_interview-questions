# Find the Maximum Length of a Good Subsequence I

**Difficulty:** Medium · **Source:** [LeetCode 3176](https://leetcode.com/problems/find-the-maximum-length-of-a-good-subsequence-i/)

## Problem

Longest subsequence with at most `k` unequal neighbours (small input).

## Example

```text
input:  [1, 2, 1, 1, 3], 2
output: 4
```

## Approach

DP by changes used: extend **the same value**, or the best of one fewer change.

## Complexity

- Time: O(nk)
- Space: O(nk)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

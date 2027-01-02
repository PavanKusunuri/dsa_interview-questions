# Longest Increasing Subsequence II

**Difficulty:** Hard · **Source:** [LeetCode 2407](https://leetcode.com/problems/longest-increasing-subsequence-ii/)

## Problem

Longest strictly increasing subsequence whose adjacent values differ by at most `k`.

## Example

```text
input:  [4, 2, 1, 4, 3, 4, 5, 8, 15], 3
output: 5
```

## Approach

A **max segment tree over values**: extend the best chain ending in `[x - k, x - 1]`.

## Complexity

- Time: O(n log max)
- Space: O(max)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

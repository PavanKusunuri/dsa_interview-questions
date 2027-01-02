# Find the Most Competitive Subsequence

**Difficulty:** Medium · **Source:** [LeetCode 1673](https://leetcode.com/problems/find-the-most-competitive-subsequence/)

## Problem

Lexicographically smallest subsequence of length `k`.

## Example

```text
input:  [3, 5, 2, 6], 2
output: [2, 6]
```

## Approach

A **monotonic stack** that pops larger values while enough elements remain.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

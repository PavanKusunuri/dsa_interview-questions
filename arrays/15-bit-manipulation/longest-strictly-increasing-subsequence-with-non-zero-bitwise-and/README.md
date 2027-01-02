# Longest Strictly Increasing Subsequence With Non-Zero Bitwise AND

**Difficulty:** Medium · **Source:** [LeetCode 3825](https://leetcode.com/problems/longest-strictly-increasing-subsequence-with-non-zero-bitwise-and/)

## Problem

Longest increasing subsequence with a non-zero AND.

## Example

```text
input:  [5, 4, 7]
output: 2
```

## Approach

Some bit is shared: run **LIS once per bit**.

## Complexity

- Time: O(30 n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

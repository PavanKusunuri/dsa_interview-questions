# Bitwise OR of All Subsequence Sums

**Difficulty:** Medium · **Source:** [LeetCode 2505](https://leetcode.com/problems/bitwise-or-of-all-subsequence-sums/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the bitwise OR of the sums of all subsequences.

## Example

```text
input:  [2, 1, 0, 3]
output: 7
```

## Approach

Every bit that appears comes from an **element or a prefix sum** (that is where carries show up).

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

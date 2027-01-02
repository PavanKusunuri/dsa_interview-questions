# Longest Subarray Divisible by K with At Most One Negation I

**Difficulty:** Medium · **Source:** [LeetCode 4063](https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-i/)

## Problem

Longest subarray divisible by `k` after negating at most one element (small input).

## Example

```text
input:  [4, 1, 2], 3
output: 3
```

## Approach

Negating `x` works when **`2x` is congruent to the sum**; keep those remainders while extending.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

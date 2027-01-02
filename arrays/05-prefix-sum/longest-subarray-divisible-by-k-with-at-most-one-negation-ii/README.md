# Longest Subarray Divisible by K with At Most One Negation II

**Difficulty:** Hard · **Source:** [LeetCode 4064](https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-ii/)

## Problem

Longest subarray divisible by `k` after negating at most one element (large input).

## Example

```text
input:  [4, 1, 2], 3
output: 3
```

## Approach

Only the first position of each prefix remainder matters, so **each (remainder, element) pair is handled once**.

## Complexity

- Time: O(n + k^2)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

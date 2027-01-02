# Longest Balanced Subarray I

**Difficulty:** Medium · **Source:** [LeetCode 3719](https://leetcode.com/problems/longest-balanced-subarray-i/)

## Problem

Longest subarray with as many distinct evens as distinct odds (small input).

## Example

```text
input:  [2, 5, 4, 3]
output: 4
```

## Approach

**Extend from every start**, tracking the distinct values by parity.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

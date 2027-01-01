# Largest Palindromic Number from Digits

**Difficulty:** Medium · **Source:** [LeetCode 2384](https://leetcode.com/problems/largest-palindromic-number/)

## Problem

Using some of the digits, build the largest palindrome with no leading zeros.

## Example

```text
input:  "444947137"
output: "7449447"
```

## Approach

Place pairs from 9 down to form the left half (skip a half made only of zeros), then the largest leftover digit in the middle.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

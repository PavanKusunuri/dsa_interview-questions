# Unique Length-3 Palindromic Subsequences

**Difficulty:** Medium · **Source:** [LeetCode 1930](https://leetcode.com/problems/unique-length-3-palindromic-subsequences/)

## Problem

Count distinct palindromic subsequences of length 3.

## Example

```text
input:  "aabca"
output: 3
```

## Approach

The form is `x ? x`. For each letter `x`, take its first and last occurrence; every distinct letter strictly between them gives one palindrome.

## Complexity

- Time: O(26 * n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

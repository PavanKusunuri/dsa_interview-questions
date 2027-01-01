# Longest Palindrome from Two Substrings I

**Difficulty:** Medium · **Source:** [LeetCode 3503](https://leetcode.com/problems/longest-palindrome-after-substring-concatenation-i/)

## Problem

Concatenate a (possibly empty) substring of `s` with one of `t`. Find the longest palindrome possible.

## Example

```text
input:  "a", "a"
output: 2
```

## Approach

Lengths are at most 30, so try every pair of substrings.

## Complexity

- Time: O(n^2 * m^2 * (n + m))
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

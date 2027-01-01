# Construct K Palindrome Strings

**Difficulty:** Medium · **Source:** [LeetCode 1400](https://leetcode.com/problems/construct-k-palindrome-strings/)

## Problem

Can all letters of `s` be used to build exactly `k` non-empty palindromes?

## Example

```text
input:  "annabelle", 2
output: true
```

## Approach

Each palindrome absorbs at most one odd-count letter, so you need `odd_letters <= k`. You also need `k <= len(s)`. Both together are sufficient.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

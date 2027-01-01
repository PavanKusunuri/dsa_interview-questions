# Longest Palindrome from Two Substrings II

**Difficulty:** Hard · **Source:** [LeetCode 3504](https://leetcode.com/problems/longest-palindrome-after-substring-concatenation-ii/)

## Problem

The same problem with lengths up to 1000.

## Example

```text
input:  "a", "a"
output: 2
```

## Approach

The answer is a mirrored piece (common substring of `s` and reversed `t`) around a palindrome lying in just one of them. Precompute the **longest palindrome starting** at each index and extend a common-substring DP with it.

## Complexity

- Time: O((n + m)^2)
- Space: O(n * m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

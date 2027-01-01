# Palindrome from Two Subsequences

**Difficulty:** Hard · **Source:** [LeetCode 1771](https://leetcode.com/problems/maximize-palindrome-length-from-subsequences/)

## Problem

Take a non-empty subsequence from each word and join them. Find the longest palindrome possible.

## Example

```text
input:  "cacb", "cbba"
output: 5
```

## Approach

Longest palindromic subsequence of `word1 + word2`, but only record answers whose **outermost pair** has one end in each word.

## Complexity

- Time: O((n + m)^2)
- Space: O((n + m)^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

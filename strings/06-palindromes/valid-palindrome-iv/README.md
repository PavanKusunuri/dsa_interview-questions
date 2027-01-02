# Palindrome after One or Two Changes

**Difficulty:** Medium · **Source:** [LeetCode 2330](https://leetcode.com/problems/valid-palindrome-iv/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Can `s` become a palindrome by changing exactly one or two characters?

## Example

```text
input:  "abcdba"
output: true
```

## Approach

Each change fixes at most one mismatched pair, and spare changes are harmless, so allow **at most two** mismatches.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Longest Almost-Palindrome

**Difficulty:** Medium · **Source:** [LeetCode 3844](https://leetcode.com/problems/longest-almost-palindromic-substring/)

## Problem

Find the longest substring that becomes a palindrome after deleting exactly one character.

## Example

```text
input:  "abca"
output: 4
```

## Approach

Expand around every centre; at the first mismatch, **skip one side** and keep expanding.

## Complexity

- Time: O(n^2)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

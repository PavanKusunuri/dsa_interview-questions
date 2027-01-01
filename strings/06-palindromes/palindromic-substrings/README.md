# Palindromic Substrings

**Difficulty:** Medium · **Source:** [LeetCode 647](https://leetcode.com/problems/palindromic-substrings/)

## Problem

Count all palindromic substrings (different positions count separately).

## Example

```text
input:  "abc"
output: 3
```

## Approach

Expand around each of the `2n - 1` centres; every successful expansion step is one more palindrome.

## Complexity

- Time: O(n^2)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

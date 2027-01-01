# Subsequence Using Cyclic Increments

**Difficulty:** Medium · **Source:** [LeetCode 2825](https://leetcode.com/problems/make-string-a-subsequence-using-cyclic-increments/)

## Problem

You may increment any set of characters of `str1` once (`z` wraps to `a`). Can `str2` become a subsequence?

## Example

```text
input:  "abc", "ad"
output: true
```

## Approach

Greedy two pointers: a character of `str1` matches if it equals the target or its next letter does.

## Complexity

- Time: O(n + m)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

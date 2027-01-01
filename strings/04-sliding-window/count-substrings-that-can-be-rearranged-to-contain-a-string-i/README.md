# Substrings Covering a Word's Letters I

**Difficulty:** Medium · **Source:** [LeetCode 3297](https://leetcode.com/problems/count-substrings-that-can-be-rearranged-to-contain-a-string-i/)

## Problem

Count substrings of `word1` that can be rearranged to start with `word2`.

## Example

```text
input:  "bcca", "abc"
output: 1
```

## Approach

That means the substring has **at least** the letters of `word2`. Slide a window; once it covers them, every earlier start works too.

## Complexity

- Time: O(n + m)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Longest Special Substring Seen Thrice I

**Difficulty:** Medium · **Source:** [LeetCode 2981](https://leetcode.com/problems/find-longest-special-substring-that-occurs-thrice-i/)

## Problem

Find the longest single-letter substring that occurs at least three times, or -1. Length is at most 50.

## Example

```text
input:  "aaaa"
output: 2
```

## Approach

Count every run-prefix substring; the limits are tiny.

## Complexity

- Time: O(n^2) substrings
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

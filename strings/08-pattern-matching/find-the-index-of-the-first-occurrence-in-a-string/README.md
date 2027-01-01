# Find the Index of the First Occurrence (KMP)

**Difficulty:** Easy · **Source:** [LeetCode 28](https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/)

## Problem

Return the first index of `needle` in `haystack`, or -1. This is the standard place to show KMP.

## Example

```text
input:  "sadbutsad", "sad"
output: 0
```

## Approach

**KMP** never moves backwards in the text.
1. Build `fail[i]`: the length of the longest proper prefix of `needle[:i+1]` that is also its suffix.
2. Scan the text. On a mismatch, fall back to `fail[k-1]` instead of restarting.

The naive check at every index is O(n * m) and is a fine first answer.

## Complexity

- Time: O(n + m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

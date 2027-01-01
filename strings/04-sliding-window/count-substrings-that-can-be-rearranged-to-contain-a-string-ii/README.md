# Substrings Covering a Word's Letters II

**Difficulty:** Hard · **Source:** [LeetCode 3298](https://leetcode.com/problems/count-substrings-that-can-be-rearranged-to-contain-a-string-ii/)

## Problem

The same count with `word1` up to a million letters.

## Example

```text
input:  "bcca", "abc"
output: 1
```

## Approach

The sliding window is already linear; only the implementation must be tight, so use a fixed array of 26 counters.

## Complexity

- Time: O(n + m)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

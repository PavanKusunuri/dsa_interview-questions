# Longest Repeating Character Replacement

**Difficulty:** Medium · **Source:** [LeetCode 424](https://leetcode.com/problems/longest-repeating-character-replacement/)

## Problem

You may replace at most `k` characters. Find the longest substring that can be made of a single letter.

## Example

```text
input:  "ABAB", 2
output: 4
```

## Approach

A window is fixable when `length - count_of_most_common_letter <= k`. Grow the window; if it becomes invalid, slide it by one.

`most` is never decreased on purpose: the answer can only improve when a higher `most` appears, so a stale value is harmless.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

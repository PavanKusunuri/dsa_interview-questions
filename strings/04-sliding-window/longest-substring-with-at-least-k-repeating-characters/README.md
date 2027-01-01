# Longest Substring with At Least K Repeating Characters

**Difficulty:** Medium · **Source:** [LeetCode 395](https://leetcode.com/problems/longest-substring-with-at-least-k-repeating-characters/)

## Problem

Find the longest substring in which every character present occurs at least `k` times.

## Example

```text
input:  "aaabb", 3
output: 3
```

## Approach

**Divide and conquer.** A character that occurs fewer than `k` times in the whole string can never be inside a valid substring, so split on it and solve the pieces. Each level removes at least one distinct letter, so depth is at most 26.

## Complexity

- Time: O(26 * n)
- Space: O(26 * n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

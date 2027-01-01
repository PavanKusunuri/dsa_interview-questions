# Minimum Steps to Make Two Strings Anagram

**Difficulty:** Medium · **Source:** [LeetCode 1347](https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram/)

## Problem

`s` and `t` have equal length. Find the minimum number of characters of `t` to replace so it becomes an anagram of `s`.

## Example

```text
input:  "bab", "aba"
output: 1
```

## Approach

The letters `s` has in surplus over `t` are exactly the replacements needed.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

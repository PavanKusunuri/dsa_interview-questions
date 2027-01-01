# Unique Substrings in Wraparound String

**Difficulty:** Medium · **Source:** [LeetCode 467](https://leetcode.com/problems/unique-substrings-in-wraparound-string/)

## Problem

The base is `...zabcd...zabc...` repeated forever. Count the distinct non-empty substrings of `s` that occur in it.

## Example

```text
input:  "a"
output: 1
```

## Approach

A valid substring is determined by its **last letter and length**. For each letter keep the longest valid run ending there; that many distinct substrings end with it.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

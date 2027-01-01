# Distinct Echo Substrings

**Difficulty:** Hard · **Source:** [LeetCode 1316](https://leetcode.com/problems/distinct-echo-substrings/)

## Problem

Count distinct substrings of the form `x + x`.

## Example

```text
input:  "abcabcabc"
output: 3
```

## Approach

For each half-length `L`, count how many consecutive positions satisfy `text[i] == text[i + L]`. Whenever that run reaches `L`, an echo ends there; add it to a set.

## Complexity

- Time: O(n^2) plus the cost of storing the echoes
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

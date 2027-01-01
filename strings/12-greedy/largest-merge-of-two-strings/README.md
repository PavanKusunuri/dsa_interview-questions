# Largest Merge of Two Strings

**Difficulty:** Medium · **Source:** [LeetCode 1754](https://leetcode.com/problems/largest-merge-of-two-strings/)

## Problem

Repeatedly take the first character of either string to build the largest result.

## Example

```text
input:  "cabaa", "bcaaa"
output: "cbcabaaaaa"
```

## Approach

Take from the string whose **remaining suffix** is larger; comparing whole suffixes settles ties on the first letter.

## Complexity

- Time: O((n + m)^2)
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

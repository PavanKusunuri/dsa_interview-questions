# Longest Nice Substring

**Difficulty:** Easy · **Source:** [LeetCode 1763](https://leetcode.com/problems/longest-nice-substring/)

## Problem

A string is nice if every letter in it appears in both cases. Return the longest nice substring (earliest on ties).

## Example

```text
input:  "YazaAay"
output: "aAa"
```

## Approach

A letter with no opposite-case partner cannot be in the answer, so split around it and recurse on both sides.

## Complexity

- Time: O(n * 52)
- Space: O(n) recursion

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

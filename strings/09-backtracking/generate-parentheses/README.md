# Generate Parentheses

**Difficulty:** Medium · **Source:** [LeetCode 22](https://leetcode.com/problems/generate-parentheses/)

## Problem

Generate all valid strings of `n` bracket pairs.

## Example

```text
input:  3
output: ["((()))", "(()())", "(())()", "()(())", "()()()"]
```

## Approach

Backtrack with two counters. Add `(` while fewer than `n` are used; add `)` only while it has an unmatched `(`. Every path is valid, so nothing needs filtering.

## Complexity

- Time: O(4^n / sqrt(n)), the Catalan number
- Space: O(n) excluding output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Reverse Substrings Between Parentheses

**Difficulty:** Medium · **Source:** [LeetCode 1190](https://leetcode.com/problems/reverse-substrings-between-each-pair-of-parentheses/)

## Problem

Reverse the text inside every bracket pair, innermost first, and drop the brackets.

## Example

```text
input:  "(abcd)"
output: "dcba"
```

## Approach

Keep a stack of partial strings. On `(` start a new one; on `)` reverse it and append it to the one below.

An O(n) alternative: pair up the brackets, then walk the string, jumping to the partner and flipping direction at each bracket.

## Complexity

- Time: O(n^2) worst case
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

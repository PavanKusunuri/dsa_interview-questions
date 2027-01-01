# Mini Parser (Nested Integer Lists)

**Difficulty:** Medium · **Source:** [LeetCode 385](https://leetcode.com/problems/mini-parser/)

## Problem

Parse a string such as `[123,[456,[789]]]` into nested lists of integers without using a JSON parser.

## Example

```text
input:  "324"
output: 324
```

## Approach

A stack of open lists. Read numbers as whole tokens; `[` opens a list and `]` closes it into its parent.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

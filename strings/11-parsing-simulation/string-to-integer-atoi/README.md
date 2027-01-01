# String to Integer (atoi)

**Difficulty:** Medium · **Source:** [LeetCode 8](https://leetcode.com/problems/string-to-integer-atoi/)

## Problem

Parse an integer: skip leading spaces, read an optional sign, then digits until a non-digit. Clamp to 32-bit signed range.

## Example

```text
input:  "42"
output: 42
```

## Approach

Follow the four steps in order. The marks are in the edge cases: empty input, a sign with no digits, leading zeros, trailing words and overflow.

Ask the interviewer about anything unspecified instead of assuming.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Thousand Separator

**Difficulty:** Easy · **Source:** [LeetCode 1556](https://leetcode.com/problems/thousand-separator/)

## Problem

Format a non-negative integer with `.` between groups of three digits.

## Example

```text
input:  987
output: "987"
```

## Approach

A lookahead regex places a dot wherever a multiple of three digits remains.

## Complexity

- Time: O(d^2) for the lookahead, d = number of digits
- Space: O(d)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

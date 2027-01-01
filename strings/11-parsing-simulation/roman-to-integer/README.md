# Roman to Integer

**Difficulty:** Easy · **Source:** [LeetCode 13](https://leetcode.com/problems/roman-to-integer/)

## Problem

Convert a Roman numeral to an integer.

## Example

```text
input:  "III"
output: 3
```

## Approach

Add each symbol's value, but **subtract** it when a larger symbol follows (`IV`, `XC`, `CM`).

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

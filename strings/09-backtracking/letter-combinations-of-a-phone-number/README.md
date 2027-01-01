# Letter Combinations of a Phone Number

**Difficulty:** Medium · **Source:** [LeetCode 17](https://leetcode.com/problems/letter-combinations-of-a-phone-number/)

## Problem

Return every letter string a sequence of digits 2-9 can spell on a phone keypad.

## Example

```text
input:  "23"
output: ["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"]
```

## Approach

Build the results digit by digit: each existing prefix branches into the 3 or 4 letters of the next digit. Empty input gives an empty list.

## Complexity

- Time: O(4^n * n)
- Space: O(4^n * n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

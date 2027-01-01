# Valid Number

**Difficulty:** Hard · **Source:** [LeetCode 65](https://leetcode.com/problems/valid-number/)

## Problem

Decide whether a string is a valid integer or decimal, with an optional exponent.

## Example

```text
input:  "0"
output: true
```

## Approach

Write the grammar down first: `[sign] (digits[.digits] | .digits) [(e|E) [sign] digits]`. A regular expression states it directly; a finite-state machine or flag-based scan is the usual follow-up.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Ambiguous Coordinates

**Difficulty:** Medium · **Source:** [LeetCode 816](https://leetcode.com/problems/ambiguous-coordinates/)

## Problem

Commas, decimal points and spaces were removed from `"(x, y)"`. Return every possible original.

## Example

```text
input:  "(123)"
output: ["(1, 2.3)", "(1, 23)", "(1.2, 3)", "(12, 3)"]
```

## Approach

Try each split into two parts. For each part list the valid numbers: no extra leading zeros in the integer part and no trailing zero after the point.

## Complexity

- Time: O(n^3)
- Space: O(n^3)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

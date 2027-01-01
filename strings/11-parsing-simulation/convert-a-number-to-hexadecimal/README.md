# Convert a Number to Hexadecimal

**Difficulty:** Easy · **Source:** [LeetCode 405](https://leetcode.com/problems/convert-a-number-to-hexadecimal/)

## Problem

Return the hex form of a 32-bit integer (two's complement for negatives), without the built-in conversion.

## Example

```text
input:  26
output: "1a"
```

## Approach

Take 4 bits at a time. Masking with `0xFFFFFFFF` (or `>>> 0` in JavaScript) gives the two's complement bit pattern.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

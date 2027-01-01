# Cheapest Bit Flips to Make Strings Equal

**Difficulty:** Medium · **Source:** [LeetCode 2896](https://leetcode.com/problems/apply-operations-to-make-two-strings-equal/)

## Problem

Flip any two bits for `x`, or two adjacent bits for 1. Make `s1` equal `s2`, or return -1.

## Example

```text
input:  "1100011000", "0101001010", 2
output: 4
```

## Approach

Only mismatch positions matter, and their number must be even. DP over them in order: pair the current one with the previous (cost = distance) or treat it as half of an `x` operation.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

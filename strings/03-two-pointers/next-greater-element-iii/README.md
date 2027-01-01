# Next Greater Element III

**Difficulty:** Medium · **Source:** [LeetCode 556](https://leetcode.com/problems/next-greater-element-iii/)

## Problem

Return the smallest integer larger than `n` made of the same digits, or -1 (also if it exceeds a 32-bit signed int).

## Example

```text
input:  12
output: 21
```

## Approach

This is **next permutation** on the digit string:
1. From the right, find the first digit smaller than its neighbour (the pivot).
2. Swap it with the smallest larger digit to its right.
3. Reverse the suffix.

## Complexity

- Time: O(d), the number of digits
- Space: O(d)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

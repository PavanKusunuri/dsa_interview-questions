# Largest Multiple of Three

**Difficulty:** Hard · **Source:** [LeetCode 1363](https://leetcode.com/problems/largest-multiple-of-three/)

## Problem

Largest multiple of three formed from some of the digits.

## Example

```text
input:  [8, 1, 9]
output: "981"
```

## Approach

If the digit sum is off, drop **one smallest digit with that remainder**, else two with the other remainder. Then write digits from largest down.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

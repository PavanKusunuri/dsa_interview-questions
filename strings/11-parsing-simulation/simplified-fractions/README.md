# Simplified Fractions

**Difficulty:** Medium · **Source:** [LeetCode 1447](https://leetcode.com/problems/simplified-fractions/)

## Problem

List all reduced fractions strictly between 0 and 1 with denominator at most `n`.

## Example

```text
input:  2
output: ["1/2"]
```

## Approach

Keep a pair only when the greatest common divisor is 1.

## Complexity

- Time: O(n^2 log n)
- Space: O(1) excluding output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

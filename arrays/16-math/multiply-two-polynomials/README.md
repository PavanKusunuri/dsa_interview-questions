# Multiply Two Polynomials

**Difficulty:** Hard · **Source:** [LeetCode 3549](https://leetcode.com/problems/multiply-two-polynomials/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the coefficients of the product of two large polynomials.

## Example

```text
input:  [3, 2, 5], [1, 4]
output: [3, 14, 13, 20]
```

## Approach

**Fast convolution**: Python packs each polynomial into one big integer (Kronecker substitution); JavaScript uses an FFT.

## Complexity

- Time: O(n log n) for the FFT
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

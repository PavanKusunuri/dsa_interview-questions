# Max Product of Two Palindromic Subsequences

**Difficulty:** Medium · **Source:** [LeetCode 2002](https://leetcode.com/problems/maximum-product-of-the-length-of-two-palindromic-subsequences/)

## Problem

Pick two **disjoint** palindromic subsequences and maximise the product of their lengths (`len(s) <= 12`).

## Example

```text
input:  "leetcodecom"
output: 9
```

## Approach

With `n <= 12`, enumerate every subset as a bitmask and record the palindromic ones. Then for each pair of disjoint masks take the best product.

## Complexity

- Time: O(3^n) or O(4^n) pair checks, tiny for n = 12
- Space: O(2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

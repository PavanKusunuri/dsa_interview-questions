# Count Triplets That Can Form Two Arrays of Equal XOR

**Difficulty:** Medium · **Source:** [LeetCode 1442](https://leetcode.com/problems/count-triplets-that-can-form-two-arrays-of-equal-xor/)

## Problem

Count splits where two adjacent segments have equal XOR.

## Example

```text
input:  [2, 3, 1, 6, 7]
output: 4
```

## Approach

`a == b` means the XOR of `i..k` is 0, so every pair of **equal prefix XORs** contributes `k - i - 1` choices of `j`.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

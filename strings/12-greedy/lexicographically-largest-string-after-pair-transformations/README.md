# Largest String by Merging Pairs

**Difficulty:** Medium · **Source:** [LeetCode 4036](https://leetcode.com/problems/lexicographically-largest-string-after-pair-transformations/)

## Problem

Start with `x` letters `a`. Two equal neighbours may merge into the next letter (never past `z`). Return the largest string for each `x`.

## Example

```text
input:  [2, 5, 7]
output: ["b", "ca", "cba"]
```

## Approach

This is **binary**: `a` is worth 1, `b` 2, up to `z` worth `2^25`. Take as many `z` as possible, then one letter per set bit from high to low.

## Complexity

- Time: O(26 * n)
- Space: O(26 * n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

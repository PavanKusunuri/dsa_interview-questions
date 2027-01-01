# Swaps to Make a Binary String Alternate

**Difficulty:** Medium · **Source:** [LeetCode 1864](https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-binary-string-alternating/)

## Problem

Find the fewest swaps (any two positions) to make the bits alternate, or -1.

## Example

```text
input:  "111000"
output: 1
```

## Approach

The counts may differ by at most one, which fixes the starting bit (or allows both). Each swap fixes two mismatches.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

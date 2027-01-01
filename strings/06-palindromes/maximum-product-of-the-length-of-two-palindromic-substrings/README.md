# Two Non-Overlapping Odd Palindromes

**Difficulty:** Hard · **Source:** [LeetCode 1960](https://leetcode.com/problems/maximum-product-of-the-length-of-two-palindromic-substrings/)

## Problem

Maximise the product of the lengths of two non-overlapping odd-length palindromic substrings.

## Example

```text
input:  "ababbb"
output: 9
```

## Approach

**Manacher** gives the radius at each centre. Derive the longest palindrome ending at each index (it shrinks by 2 per step leftwards), take prefix maxima, do the same from the right, and combine at every split.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

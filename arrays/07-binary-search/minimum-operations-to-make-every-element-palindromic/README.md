# Minimum Operations to Make Every Element Palindromic

**Difficulty:** Medium · **Source:** [LeetCode 4053](https://leetcode.com/problems/minimum-operations-to-make-every-element-palindromic/)

## Problem

Fewest steps of two turning every number into a palindrome.

## Example

```text
input:  [10, 12, 14, 16]
output: 9
```

## Approach

List all palindromes once, split **by parity**, and binary search the nearest.

## Complexity

- Time: O(P log P + n log P)
- Space: O(P)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

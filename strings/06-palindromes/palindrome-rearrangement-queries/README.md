# Palindrome Rearrangement Queries

**Difficulty:** Hard · **Source:** [LeetCode 2983](https://leetcode.com/problems/palindrome-rearrangement-queries/)

## Problem

Each query lets you rearrange one range in the left half and one in the right half. Can the string become a palindrome?

## Example

```text
input:  "abcabc", [[1, 1, 3, 5], [0, 2, 5, 5]]
output: [true, true]
```

## Approach

Fold the string: compare the left half with the reversed right half. Every mismatch must lie inside a free range, and with **prefix letter counts** each of the ways the two ranges can overlap reduces to comparing count vectors.

## Complexity

- Time: O(26 * (n + q))
- Space: O(26 * n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

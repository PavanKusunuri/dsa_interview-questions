# Palindrome Partitioning IV

**Difficulty:** Hard · **Source:** [LeetCode 1745](https://leetcode.com/problems/palindrome-partitioning-iv/)

## Problem

Can the string be split into exactly three non-empty palindromes?

## Example

```text
input:  "abcbdd"
output: true
```

## Approach

Build a table of which substrings are palindromes, then try every pair of cuts.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

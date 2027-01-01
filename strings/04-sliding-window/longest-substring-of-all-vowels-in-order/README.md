# Longest Substring of All Vowels in Order

**Difficulty:** Medium · **Source:** [LeetCode 1839](https://leetcode.com/problems/longest-substring-of-all-vowels-in-order/)

## Problem

Find the longest substring containing all five vowels in non-decreasing order.

## Example

```text
input:  "aeiaaioaaaaeiiiiouuuooaauuaeiu"
output: 13
```

## Approach

Extend while letters do not decrease; count how many times the letter changes. A run with 5 distinct values is valid.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

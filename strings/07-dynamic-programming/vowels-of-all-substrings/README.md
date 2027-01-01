# Vowels of All Substrings

**Difficulty:** Medium · **Source:** [LeetCode 2063](https://leetcode.com/problems/vowels-of-all-substrings/)

## Problem

Sum the number of vowels over every substring.

## Example

```text
input:  "aba"
output: 6
```

## Approach

Count contributions: the vowel at index `i` is in `(i + 1) * (n - i)` substrings.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

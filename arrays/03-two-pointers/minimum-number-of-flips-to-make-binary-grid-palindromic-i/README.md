# Minimum Number of Flips to Make Binary Grid Palindromic I

**Difficulty:** Medium · **Source:** [LeetCode 3239](https://leetcode.com/problems/minimum-number-of-flips-to-make-binary-grid-palindromic-i/)

## Problem

Fewest flips making all rows, or all columns, palindromes.

## Example

```text
input:  [[1, 0, 0], [0, 0, 0], [0, 0, 1]]
output: 2
```

## Approach

**Count mismatched mirror pairs** in each direction and take the smaller.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

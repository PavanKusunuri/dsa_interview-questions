# Minimum Number of Flips to Make Binary Grid Palindromic II

**Difficulty:** Medium · **Source:** [LeetCode 3240](https://leetcode.com/problems/minimum-number-of-flips-to-make-binary-grid-palindromic-ii/)

## Problem

Fewest flips for fully palindromic lines with the number of ones divisible by 4.

## Example

```text
input:  [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
output: 3
```

## Approach

Fix **groups of four mirrors**; then settle the middle row and column, whose pairs must fix the count mod 4.

## Complexity

- Time: O(mn)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

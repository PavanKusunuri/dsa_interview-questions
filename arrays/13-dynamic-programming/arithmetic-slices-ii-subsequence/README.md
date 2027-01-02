# Arithmetic Slices II - Subsequence

**Difficulty:** Hard · **Source:** [LeetCode 446](https://leetcode.com/problems/arithmetic-slices-ii-subsequence/)

## Problem

Count arithmetic subsequences of length at least three.

## Example

```text
input:  [2, 4, 6, 8, 10]
output: 7
```

## Approach

For each index map **difference to the number of subsequences** of length two or more ending there; extending one makes a valid answer.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Closest Subsequence Sum

**Difficulty:** Hard · **Source:** [LeetCode 1755](https://leetcode.com/problems/closest-subsequence-sum/)

## Problem

Closest subsequence sum to a goal.

## Example

```text
input:  [5, -7, 3, 5], 6
output: 0
```

## Approach

**Meet in the middle:** list all sums of each half, sort them and walk with two pointers.

## Complexity

- Time: O(n 2^(n/2))
- Space: O(2^(n/2))

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

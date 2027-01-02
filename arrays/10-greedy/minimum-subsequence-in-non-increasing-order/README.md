# Minimum Subsequence in Non-Increasing Order

**Difficulty:** Easy · **Source:** [LeetCode 1403](https://leetcode.com/problems/minimum-subsequence-in-non-increasing-order/)

## Problem

Smallest group of elements whose sum exceeds the sum of the rest.

## Example

```text
input:  [4, 3, 10, 9, 8]
output: [10, 9]
```

## Approach

**Take the largest first** until past half the total.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

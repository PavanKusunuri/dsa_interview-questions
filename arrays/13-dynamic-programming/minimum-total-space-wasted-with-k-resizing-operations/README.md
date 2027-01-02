# Minimum Total Space Wasted With K Resizing Operations

**Difficulty:** Medium · **Source:** [LeetCode 1959](https://leetcode.com/problems/minimum-total-space-wasted-with-k-resizing-operations/)

## Problem

Least wasted space for a dynamic array with at most `k` resizes.

## Example

```text
input:  [10, 20], 0
output: 10
```

## Approach

Split into **`k + 1` segments**, each sized at its maximum. DP over prefixes and segment count.

## Complexity

- Time: O(n^2 k)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Longest Subarray With Restricted Pair Sums

**Difficulty:** Medium · **Source:** [LeetCode 4067](https://leetcode.com/problems/longest-subarray-with-restricted-pair-sums/)

## Problem

Longest subarray where no element is the sum of two others.

## Example

```text
input:  [2, 3, 5, 3, 2, 1]
output: 3
```

## Approach

**Sliding window** with value counts; check the new value as a sum and as an addend.

## Complexity

- Time: O(nV)
- Space: O(V)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

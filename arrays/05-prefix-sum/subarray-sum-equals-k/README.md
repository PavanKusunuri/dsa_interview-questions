# Subarray Sum Equals K

**Difficulty:** Medium · **Source:** [LeetCode 560](https://leetcode.com/problems/subarray-sum-equals-k/)

## Problem

Count subarrays whose sum is exactly `k`.

## Example

```text
input:  [1, 1, 1], 2
output: 2
```

## Approach

A subarray sums to `k` when two **prefix sums differ by `k`**, so count earlier prefixes in a map.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

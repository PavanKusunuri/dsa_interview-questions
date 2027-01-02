# Count Distinct Subarrays Divisible by K in Sorted Array

**Difficulty:** Hard · **Source:** [LeetCode 3729](https://leetcode.com/problems/count-distinct-subarrays-divisible-by-k-in-sorted-array/)

## Problem

Count distinct subarray sequences of a sorted array with sum divisible by `k`.

## Example

```text
input:  [1, 2, 3], 3
output: 3
```

## Approach

Count by prefix remainders, then remove **repeats, which only happen inside a run** of equal values.

## Complexity

- Time: O(n)
- Space: O(min(n, k))

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

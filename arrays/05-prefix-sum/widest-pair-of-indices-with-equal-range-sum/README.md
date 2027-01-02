# Widest Pair of Indices With Equal Range Sum

**Difficulty:** Medium · **Source:** [LeetCode 1983](https://leetcode.com/problems/widest-pair-of-indices-with-equal-range-sum/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the widest `j - i + 1` where the subarrays `nums1[i..j]` and `nums2[i..j]` have equal sums, or `0`.

## Example

```text
input:  [1, 1, 0, 1], [0, 1, 1, 0]
output: 3
```

## Approach

Take **prefix sums of the difference** and remember the first index of each.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

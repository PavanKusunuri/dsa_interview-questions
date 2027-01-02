# Count Pairs in Two Arrays

**Difficulty:** Medium · **Source:** [LeetCode 1885](https://leetcode.com/problems/count-pairs-in-two-arrays/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count pairs `i < j` with `nums1[i] + nums1[j] > nums2[i] + nums2[j]`.

## Example

```text
input:  [2, 1, 2, 1], [1, 2, 1, 2]
output: 1
```

## Approach

Rewrite as `d[i] + d[j] > 0` with `d = nums1 - nums2`, sort, and use **two pointers**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

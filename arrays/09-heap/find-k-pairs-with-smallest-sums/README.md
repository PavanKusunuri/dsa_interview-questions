# Find K Pairs with Smallest Sums

**Difficulty:** Medium · **Source:** [LeetCode 373](https://leetcode.com/problems/find-k-pairs-with-smallest-sums/)

## Problem

Return the `k` pairs, one from each sorted array, with the smallest sums.

## Example

```text
input:  [1, 7, 11], [2, 4, 6], 3
output: [[1, 2], [1, 4], [1, 6]]
```

## Approach

Start with each early `nums1` value paired with `nums2[0]`; popping a pair **pushes its next partner**.

## Complexity

- Time: O(k log k)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

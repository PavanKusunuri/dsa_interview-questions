# Merge Sorted Array

**Difficulty:** Easy · **Source:** [LeetCode 88](https://leetcode.com/problems/merge-sorted-array/)

## Problem

Merge the sorted `nums2` into the sorted `nums1`, which has room for both.

## Example

```text
input:      [1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3
after call: [1, 2, 2, 3, 5, 6]
```

## Approach

Fill `nums1` **from the back** with the larger of the two tails, so nothing is overwritten early.

## Complexity

- Time: O(m + n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

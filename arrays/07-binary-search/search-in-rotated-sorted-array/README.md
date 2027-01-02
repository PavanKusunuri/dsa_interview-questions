# Search in Rotated Sorted Array

**Difficulty:** Medium · **Source:** [LeetCode 33](https://leetcode.com/problems/search-in-rotated-sorted-array/)

## Problem

Find `target` in a rotated sorted array of distinct values, or return -1.

## Example

```text
input:  [4, 5, 6, 7, 0, 1, 2], 0
output: 4
```

## Approach

At every step **one half is properly sorted**. Check whether the target lies inside that half and keep or discard it.

## Complexity

- Time: O(log n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

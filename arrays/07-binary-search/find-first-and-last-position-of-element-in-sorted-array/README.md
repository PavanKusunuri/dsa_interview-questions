# Find First and Last Position of Element in Sorted Array

**Difficulty:** Medium · **Source:** [LeetCode 34](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/)

## Problem

First and last index of `target` in a sorted array, or `[-1, -1]`.

## Example

```text
input:  [5, 7, 7, 8, 8, 10], 8
output: [3, 4]
```

## Approach

Two **lower-bound** searches: for `target` and for `target + 1`.

## Complexity

- Time: O(log n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

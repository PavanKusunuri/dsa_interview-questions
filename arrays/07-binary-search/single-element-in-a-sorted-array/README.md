# Single Element in a Sorted Array

**Difficulty:** Medium · **Source:** [LeetCode 540](https://leetcode.com/problems/single-element-in-a-sorted-array/)

## Problem

Every value in a sorted array appears twice except one. Find it in logarithmic time.

## Example

```text
input:  [1, 1, 2, 3, 3, 4, 4, 8, 8]
output: 2
```

## Approach

Before the single element, pairs start at **even indices**. Binary search for where that stops being true.

## Complexity

- Time: O(log n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

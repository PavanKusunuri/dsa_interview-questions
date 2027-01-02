# Search in Rotated Sorted Array II

**Difficulty:** Medium · **Source:** [LeetCode 81](https://leetcode.com/problems/search-in-rotated-sorted-array-ii/)

## Problem

Is `target` in a rotated sorted array with duplicates?

## Example

```text
input:  [2, 5, 6, 0, 0, 1, 2], 0
output: true
```

## Approach

As in the distinct case, but when the ends and middle are **all equal**, shrink both ends by one.

## Complexity

- Time: O(log n) average, O(n) worst
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

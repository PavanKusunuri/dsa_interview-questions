# Find Minimum in Rotated Sorted Array

**Difficulty:** Medium · **Source:** [LeetCode 153](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/)

## Problem

A sorted array of distinct values was rotated. Find the minimum in logarithmic time.

## Example

```text
input:  [3, 4, 5, 1, 2]
output: 1
```

## Approach

Compare the middle with the **right end**: if it is larger, the minimum lies to the right; otherwise it is at the middle or left.

## Complexity

- Time: O(log n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Find Minimum in Rotated Sorted Array II

**Difficulty:** Hard · **Source:** [LeetCode 154](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array-ii/)

## Problem

Minimum of a rotated sorted array that may contain duplicates.

## Example

```text
input:  [1, 3, 5]
output: 1
```

## Approach

Binary search against the right end; when the middle **equals** it, drop just the right end.

## Complexity

- Time: O(log n) average, O(n) worst
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

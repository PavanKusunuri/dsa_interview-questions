# Kth Smallest Element in a Sorted Matrix

**Difficulty:** Medium · **Source:** [LeetCode 378](https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/)

## Problem

`k`-th smallest value in a matrix with sorted rows and columns.

## Example

```text
input:  [[1, 5, 9], [10, 11, 13], [12, 13, 15]], 8
output: 13
```

## Approach

**Binary search on the value**; count entries not above it by walking a staircase from the bottom-left.

## Complexity

- Time: O(n log range)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

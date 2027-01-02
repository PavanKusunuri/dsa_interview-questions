# Count Negative Numbers in a Sorted Matrix

**Difficulty:** Easy · **Source:** [LeetCode 1351](https://leetcode.com/problems/count-negative-numbers-in-a-sorted-matrix/)

## Problem

Count negatives in a grid sorted in non-increasing order both ways.

## Example

```text
input:  [[4, 3, 2, -1], [3, 2, 1, -1], [1, 1, -1, -2], [-1, -1, -2, -3]]
output: 8
```

## Approach

Walk a **staircase**: the boundary of the negatives only moves left as rows go down.

## Complexity

- Time: O(m + n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

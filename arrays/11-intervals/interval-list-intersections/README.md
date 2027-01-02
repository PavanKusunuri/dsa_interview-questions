# Interval List Intersections

**Difficulty:** Medium · **Source:** [LeetCode 986](https://leetcode.com/problems/interval-list-intersections/)

## Problem

Intersect two sorted lists of disjoint intervals.

## Example

```text
input:  [[0, 2], [5, 10], [13, 23], [24, 25]], [[1, 5], [8, 12], [15, 24], [25, 26]]
output: [[1, 2], [5, 5], [8, 10], [15, 23], [24, 24], [25, 25]]
```

## Approach

Two pointers: record the overlap, then **advance whichever ends first**.

## Complexity

- Time: O(n + m)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Wiggle Sort II

**Difficulty:** Medium · **Source:** [LeetCode 324](https://leetcode.com/problems/wiggle-sort-ii/)

## Problem

Reorder so that `nums[0] < nums[1] > nums[2] < nums[3] ...`.

## Example

```text
input:      [1, 5, 1, 1, 6, 4]
after call: [1, 6, 1, 5, 1, 4]
```

## Approach

Sort, split into halves, and **interleave both halves in descending order** so equal values stay apart.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

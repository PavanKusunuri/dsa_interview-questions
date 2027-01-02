# Convert Sorted Array to Binary Search Tree

**Difficulty:** Easy · **Source:** [LeetCode 108](https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/)

## Problem

Build a height-balanced binary search tree from a sorted array.

## Example

```text
input:  [-10, -3, 0, 5, 9]
output: [0, -3, 9, -10, null, 5]
```

## Approach

Make the **middle element the root** and recurse on both halves.

## Complexity

- Time: O(n)
- Space: O(log n) besides the tree

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

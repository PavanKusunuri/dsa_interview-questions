# Construct Quad Tree

**Difficulty:** Medium · **Source:** [LeetCode 427](https://leetcode.com/problems/construct-quad-tree/)

## Problem

Build a quad tree for a square grid of 0s and 1s.

## Example

```text
input:  [[0, 1], [1, 0]]
output: [[0, 1], [1, 0], [1, 1], [1, 1], [1, 0]]
```

## Approach

A block that is all one value is a leaf; otherwise **recurse on its four quarters**.

## Complexity

- Time: O(n^2 log n)
- Space: O(log n) besides the tree

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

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

Build the four quarters first. If they are **four leaves with the same value**, merge them into one leaf; otherwise they are the children of a new node.

## Complexity

- Time: O(n^2)
- Space: O(log n) besides the tree

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

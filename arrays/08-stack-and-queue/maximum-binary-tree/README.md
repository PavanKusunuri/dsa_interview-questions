# Maximum Binary Tree

**Difficulty:** Medium · **Source:** [LeetCode 654](https://leetcode.com/problems/maximum-binary-tree/)

## Problem

Build the tree whose root is the maximum, with the left and right parts built the same way.

## Example

```text
input:  [3, 2, 1, 6, 0, 5]
output: [6, 3, 5, null, 2, 0, null, null, 1]
```

## Approach

A **decreasing stack**: a new value adopts the popped smaller nodes as its left child and becomes the right child of what remains.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

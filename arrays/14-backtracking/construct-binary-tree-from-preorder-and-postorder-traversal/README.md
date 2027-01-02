# Construct Binary Tree from Preorder and Postorder Traversal

**Difficulty:** Medium · **Source:** [LeetCode 889](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-postorder-traversal/)

## Problem

Rebuild a binary tree from its preorder and postorder traversals.

## Example

```text
input:  [1, 2, 4, 5, 3, 6, 7], [4, 5, 2, 6, 7, 3, 1]
output: [1, 2, 3, 4, 5, 6, 7]
```

## Approach

Create nodes in preorder; a node is **finished when it appears next in postorder**, and then it is popped.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

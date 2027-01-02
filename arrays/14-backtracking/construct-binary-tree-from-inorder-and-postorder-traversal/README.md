# Construct Binary Tree from Inorder and Postorder Traversal

**Difficulty:** Medium · **Source:** [LeetCode 106](https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/)

## Problem

Rebuild a binary tree from its inorder and postorder traversals.

## Example

```text
input:  [9, 3, 15, 20, 7], [9, 15, 7, 20, 3]
output: [3, 9, 20, null, null, 15, 7]
```

## Approach

Read postorder **backwards**: it gives root, then the right subtree, then the left.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

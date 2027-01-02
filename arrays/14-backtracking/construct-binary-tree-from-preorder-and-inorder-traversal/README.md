# Construct Binary Tree from Preorder and Inorder Traversal

**Difficulty:** Medium · **Source:** [LeetCode 105](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/)

## Problem

Rebuild a binary tree from its preorder and inorder traversals.

## Example

```text
input:  [3, 9, 20, 15, 7], [9, 3, 15, 20, 7]
output: [3, 9, 20, null, null, 15, 7]
```

## Approach

Preorder gives the root; its position in inorder **splits the left and right subtrees**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Construct Binary Search Tree from Preorder Traversal

**Difficulty:** Medium · **Source:** [LeetCode 1008](https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/)

## Problem

Rebuild a binary search tree from its preorder traversal.

## Example

```text
input:  [8, 5, 1, 7, 10, 12]
output: [8, 5, 10, 1, 7, null, 12]
```

## Approach

Keep a stack of ancestors: a value larger than the top becomes the **right child of the last smaller ancestor popped**, otherwise a left child.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

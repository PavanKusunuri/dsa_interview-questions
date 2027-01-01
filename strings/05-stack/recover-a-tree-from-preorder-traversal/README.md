# Recover a Tree from Preorder Traversal

**Difficulty:** Hard · **Source:** [LeetCode 1028](https://leetcode.com/problems/recover-a-tree-from-preorder-traversal/)

## Problem

A preorder string writes each node as dashes (its depth) followed by its value. Rebuild the tree.

## Example

```text
input:  "1-2--3--4-5--6--7"
output: [1, 2, 5, 3, 4, 6, 7]
```

## Approach

Keep a stack holding the path to the current node. Pop until its size equals the new depth; the top is the parent. The result is returned as a level-order array.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

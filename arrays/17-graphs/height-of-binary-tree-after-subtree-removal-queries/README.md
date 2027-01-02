# Height of Binary Tree After Subtree Removal Queries

**Difficulty:** Hard · **Source:** [LeetCode 2458](https://leetcode.com/problems/height-of-binary-tree-after-subtree-removal-queries/)

## Problem

Height of the tree after removing each queried subtree.

## Example

```text
input:  [1, 3, 4, 2, null, 6, 5, null, null, null, null, null, 7], [4]
output: [2]
```

## Approach

For every depth keep the **two deepest reaches**; removing a node leaves the best of the others at its depth.

## Complexity

- Time: O(n + q)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

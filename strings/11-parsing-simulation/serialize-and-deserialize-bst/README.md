# Serialize and Deserialize BST

**Difficulty:** Medium · **Source:** [LeetCode 449](https://leetcode.com/problems/serialize-and-deserialize-bst/)

## Problem

Encode a binary search tree as a string as compactly as possible, and decode it.

## Example

```text
input:  [2, 1, 3]
output: [2, 1, 3]
```

## Approach

A BST's **preorder** alone is enough: while rebuilding, value bounds tell where each subtree ends, so no null markers are needed. The tree is given and returned as a level-order array.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

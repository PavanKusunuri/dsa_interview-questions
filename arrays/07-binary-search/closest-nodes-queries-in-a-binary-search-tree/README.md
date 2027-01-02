# Closest Nodes Queries in a Binary Search Tree

**Difficulty:** Medium · **Source:** [LeetCode 2476](https://leetcode.com/problems/closest-nodes-queries-in-a-binary-search-tree/)

## Problem

For each query, the floor and ceiling values in a binary search tree.

## Example

```text
input:  [6, 2, 13, 1, 4, 9, 15, null, null, null, null, null, null, 14], [2, 5, 16]
output: [[2, 2], [4, 6], [15, -1]]
```

## Approach

An **inorder walk gives a sorted list**; binary search it for each query.

## Complexity

- Time: O(n + q log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Verify Preorder Sequence in Binary Search Tree

**Difficulty:** Medium · **Source:** [LeetCode 255](https://leetcode.com/problems/verify-preorder-sequence-in-binary-search-tree/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Given distinct values, can they be the preorder traversal of a binary search tree?

## Example

```text
input:  [5, 2, 1, 3, 6]
output: true
```

## Approach

A stack of ancestors; popping means we turned right, which sets a **lower bound** for everything after.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

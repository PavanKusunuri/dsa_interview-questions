# Depth of BST Given Insertion Order

**Difficulty:** Medium · **Source:** [LeetCode 1902](https://leetcode.com/problems/depth-of-bst-given-insertion-order/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

`order` is the insertion order of a permutation into a binary search tree. Return the tree's depth.

## Example

```text
input:  [2, 1, 4, 3]
output: 3
```

## Approach

A new value hangs under its **predecessor or successor**, whichever is deeper; keep inserted values sorted.

## Complexity

- Time: O(n log n) comparisons
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

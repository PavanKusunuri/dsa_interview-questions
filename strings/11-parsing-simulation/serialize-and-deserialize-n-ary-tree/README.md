# Serialise an N-ary Tree

**Difficulty:** Hard · **Source:** [LeetCode 428](https://leetcode.com/problems/serialize-and-deserialize-n-ary-tree/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Turn a tree with any number of children per node into a string and back again. Here a node is written `[value, [children]]`.

## Example

```text
input:  [1, [[3, [[5, []], [6, []]]], [2, []], [4, []]]]
output: [1, [[3, [[5, []], [6, []]]], [2, []], [4, []]]]
```

## Approach

Write nodes in **preorder**, each followed by its number of children. Reading them back in the same order rebuilds the tree.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

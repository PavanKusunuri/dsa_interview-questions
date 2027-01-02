# Closest Node to Path in Tree

**Difficulty:** Hard · **Source:** [LeetCode 2277](https://leetcode.com/problems/closest-node-to-path-in-tree/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

In a tree, for each query `[start, end, node]` return the node on the path from `start` to `end` closest to `node`.

## Example

```text
input:  7, [[0, 1], [0, 2], [0, 3], [1, 4], [2, 5], [2, 6]], [[5, 3, 4], [5, 3, 6]]
output: [0, 2]
```

## Approach

It is the **deepest of the three pairwise lowest common ancestors**.

## Complexity

- Time: O((n + q) log n)
- Space: O(n log n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

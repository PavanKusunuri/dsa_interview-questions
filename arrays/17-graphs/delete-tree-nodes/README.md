# Delete Tree Nodes

**Difficulty:** Medium · **Source:** [LeetCode 1273](https://leetcode.com/problems/delete-tree-nodes/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Delete every subtree whose values sum to zero. Return how many nodes remain.

## Example

```text
input:  7, [-1, 0, 0, 1, 2, 2, 2], [1, -2, 4, 0, -2, -1, -1]
output: 2
```

## Approach

**Post-order**: a subtree with sum zero contributes no nodes to its parent.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

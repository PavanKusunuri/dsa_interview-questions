# Construct Binary Tree from String

**Difficulty:** Medium · **Source:** [LeetCode 536](https://leetcode.com/problems/construct-binary-tree-from-string/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Build a tree from `value(left)(right)` notation, for example `4(2(3)(1))(6)`.

## Example

```text
input:  "4(2(3)(1))(6(5))"
output: [4, 2, 6, 3, 1, 5]
```

## Approach

Keep a stack of open nodes. A number creates a node and attaches it to the top, filling left first. `)` closes the top node.

The result is returned as a level-order array so it can be tested.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

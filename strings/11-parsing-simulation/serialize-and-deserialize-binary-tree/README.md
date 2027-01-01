# Serialize and Deserialize Binary Tree

**Difficulty:** Hard · **Source:** [LeetCode 297](https://leetcode.com/problems/serialize-and-deserialize-binary-tree/)

## Problem

Convert a binary tree to a string and back.

## Example

```text
input:  [1, 2, 3, null, null, 4, 5]
output: [1, 2, 3, null, null, 4, 5]
```

## Approach

**Preorder with null markers.** Write each value, and `#` for a missing child. Deserialising consumes the tokens in the same order, so the shape is unambiguous.

The `build` and `level_order` helpers only exist so tests can describe trees as arrays.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

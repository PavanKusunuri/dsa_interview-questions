# Create Binary Tree From Descriptions

**Difficulty:** Medium · **Source:** [LeetCode 2196](https://leetcode.com/problems/create-binary-tree-from-descriptions/)

## Problem

Build a binary tree from parent, child and side descriptions.

## Example

```text
input:  [[20, 15, 1], [20, 17, 0], [50, 20, 1], [50, 80, 0], [80, 19, 1]]
output: [50, 20, 80, 15, 17, 19]
```

## Approach

Create nodes on demand in a map. The root is the one value **never listed as a child**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

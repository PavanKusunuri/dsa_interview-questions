# Construct String from Binary Tree

**Difficulty:** Medium · **Source:** [LeetCode 606](https://leetcode.com/problems/construct-string-from-binary-tree/)

## Problem

Write a tree in preorder with brackets around children, omitting pairs that are not needed.

## Example

```text
input:  [1, 2, 3, 4]
output: "1(2(4))(3)"
```

## Approach

A left child's brackets must stay when there is a right child (`()`), so the two can be told apart. The tree is given here as a level-order array.

## Complexity

- Time: O(n)
- Space: O(h)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

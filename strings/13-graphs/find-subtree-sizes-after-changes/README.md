# Subtree Sizes after Re-Parenting

**Difficulty:** Medium · **Source:** [LeetCode 3331](https://leetcode.com/problems/find-subtree-sizes-after-changes/)

## Problem

Every node moves, all at once, under its closest ancestor with the same letter (if any). Return the new subtree sizes.

## Example

```text
input:  [-1, 0, 0, 1, 1, 1], "abaabc"
output: [6, 3, 1, 1, 1, 1]
```

## Approach

DFS the original tree keeping a **stack of ancestors per letter**. Each node reports its size to the new parent, or to the old one when no ancestor matches.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

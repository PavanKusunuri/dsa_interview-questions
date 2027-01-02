# Number of Ways to Reorder Array to Get Same BST

**Difficulty:** Hard · **Source:** [LeetCode 1569](https://leetcode.com/problems/number-of-ways-to-reorder-array-to-get-same-bst/)

## Problem

Count other insertion orders that build the same binary search tree.

## Example

```text
input:  [2, 1, 3]
output: 1
```

## Approach

Each node merges its two subtrees' orders in **C(left + right, left)** ways. Adding values in reverse order with union-find finds the subtrees without recursion.

## Complexity

- Time: O(n^2) for the binomials
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

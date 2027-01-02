# Merge BSTs to Create Single BST

**Difficulty:** Hard · **Source:** [LeetCode 1932](https://leetcode.com/problems/merge-bsts-to-create-single-bst/)

## Problem

Join small binary search trees at matching leaves into one valid BST.

## Example

```text
input:  [[2, 1], [3, 2, 5], [5, 4]]
output: [3, 2, 5, 1, null, 4]
```

## Approach

The final root is the only root value **not used as a leaf**. Walk it with value bounds, grafting trees onto leaves; every tree must be used.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

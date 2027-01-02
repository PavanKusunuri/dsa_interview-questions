# Collect Coins in a Tree

**Difficulty:** Hard · **Source:** [LeetCode 2603](https://leetcode.com/problems/collect-coins-in-a-tree/)

## Problem

Shortest closed walk that gathers every coin, picking up coins within distance two.

## Example

```text
input:  [1, 0, 0, 0, 0, 1], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]]
output: 2
```

## Approach

**Trim the tree**: drop coinless leaves, then two more layers of leaves; walk each remaining edge twice.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

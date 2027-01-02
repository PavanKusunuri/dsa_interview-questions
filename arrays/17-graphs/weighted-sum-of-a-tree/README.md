# Weighted Sum of a Tree

**Difficulty:** Medium · **Source:** [LeetCode 4015](https://leetcode.com/problems/weighted-sum-of-a-tree/)

## Problem

Sum of node values weighted by height minus depth.

## Example

```text
input:  [-1, 0, 0, 0, 2, 2], [5, 2, 3, 1, 4, 6]
output: 37
```

## Approach

**BFS** for the depths, then weigh each value.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

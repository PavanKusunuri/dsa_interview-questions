# Cycle Length Queries in a Tree

**Difficulty:** Hard · **Source:** [LeetCode 2509](https://leetcode.com/problems/cycle-length-queries-in-a-tree/)

## Problem

Length of the cycle formed by adding an edge in a complete binary tree.

## Example

```text
input:  3, [[5, 3], [4, 7], [2, 3]]
output: [4, 5, 3]
```

## Approach

Walk the **larger label up** until the two meet.

## Complexity

- Time: O(n) per query
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

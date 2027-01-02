# Construct 2D Grid Matching Graph Layout

**Difficulty:** Hard · **Source:** [LeetCode 3311](https://leetcode.com/problems/construct-2d-grid-matching-graph-layout/)

## Problem

Lay out a graph known to be a grid so that neighbouring cells match its edges.

## Example

```text
input:  4, [[0, 1], [0, 2], [1, 3], [2, 3]]
output: [[0, 1], [2, 3]]   (other answers may also be valid)
```

## Approach

Start at a **lowest-degree corner**, trace one side, then fill each next row with the unused neighbours.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

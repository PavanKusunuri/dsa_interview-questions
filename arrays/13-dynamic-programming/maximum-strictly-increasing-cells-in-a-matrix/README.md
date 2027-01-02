# Maximum Strictly Increasing Cells in a Matrix

**Difficulty:** Hard · **Source:** [LeetCode 2713](https://leetcode.com/problems/maximum-strictly-increasing-cells-in-a-matrix/)

## Problem

Longest strictly increasing walk moving along rows and columns.

## Example

```text
input:  [[3, 1], [3, 4]]
output: 2
```

## Approach

Process cells **by value**, keeping the best chain length per row and column; equal values update together.

## Complexity

- Time: O(mn log(mn))
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

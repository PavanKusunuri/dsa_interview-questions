# Minimum Absolute Difference in Sliding Submatrix

**Difficulty:** Medium · **Source:** [LeetCode 3567](https://leetcode.com/problems/minimum-absolute-difference-in-sliding-submatrix/)

## Problem

Smallest difference between distinct values in every `k x k` block.

## Example

```text
input:  [[1, 8], [3, -2]], 2
output: [[2]]
```

## Approach

**Sort each block's distinct values** and compare neighbours.

## Complexity

- Time: O(mn k^2 log k)
- Space: O(k^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

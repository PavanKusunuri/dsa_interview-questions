# Matrix Block Sum

**Difficulty:** Medium · **Source:** [LeetCode 1314](https://leetcode.com/problems/matrix-block-sum/)

## Problem

For each cell, the sum of the block of radius `k` around it.

## Example

```text
input:  [[1, 2, 3], [4, 5, 6], [7, 8, 9]], 1
output: [[12, 21, 16], [27, 45, 33], [24, 39, 28]]
```

## Approach

**2D prefix sums**, clipping the block to the grid.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

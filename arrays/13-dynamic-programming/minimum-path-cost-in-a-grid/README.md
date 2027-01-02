# Minimum Path Cost in a Grid

**Difficulty:** Medium · **Source:** [LeetCode 2304](https://leetcode.com/problems/minimum-path-cost-in-a-grid/)

## Problem

Cheapest path from the top row to the bottom, paying for cells and jumps.

## Example

```text
input:  [[5, 3], [4, 0], [2, 1]], [[9, 8], [1, 5], [10, 12], [18, 6], [2, 4], [14, 3]]
output: 17
```

## Approach

**Row by row DP**: best cost to reach each column from any column above.

## Complexity

- Time: O(m n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

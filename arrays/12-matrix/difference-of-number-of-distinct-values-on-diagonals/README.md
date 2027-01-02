# Difference of Number of Distinct Values on Diagonals

**Difficulty:** Medium · **Source:** [LeetCode 2711](https://leetcode.com/problems/difference-of-number-of-distinct-values-on-diagonals/)

## Problem

For each cell, the gap between distinct counts before and after it on its diagonal.

## Example

```text
input:  [[1, 2, 3], [3, 1, 5], [3, 2, 1]]
output: [[1, 1, 0], [1, 0, 1], [0, 1, 1]]
```

## Approach

**Sweep each diagonal** once forwards and once backwards.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

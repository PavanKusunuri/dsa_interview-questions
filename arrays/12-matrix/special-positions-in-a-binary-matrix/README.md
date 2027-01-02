# Special Positions in a Binary Matrix

**Difficulty:** Easy · **Source:** [LeetCode 1582](https://leetcode.com/problems/special-positions-in-a-binary-matrix/)

## Problem

Count ones that are alone in both their row and column.

## Example

```text
input:  [[1, 0, 0], [0, 0, 1], [1, 0, 0]]
output: 1
```

## Approach

Precompute **row and column sums**.

## Complexity

- Time: O(mn)
- Space: O(m + n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Minimum Score Triangulation of Polygon

**Difficulty:** Medium · **Source:** [LeetCode 1039](https://leetcode.com/problems/minimum-score-triangulation-of-polygon/)

## Problem

Cheapest triangulation of a polygon, where a triangle costs the product of its vertices.

## Example

```text
input:  [1, 2, 3]
output: 6
```

## Approach

Interval DP: for edge `(i, j)` choose the **third vertex** of its triangle.

## Complexity

- Time: O(n^3)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

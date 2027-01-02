# Projection Area of 3D Shapes

**Difficulty:** Easy · **Source:** [LeetCode 883](https://leetcode.com/problems/projection-area-of-3d-shapes/)

## Problem

Total area of the top, front and side views of stacked cubes.

## Example

```text
input:  [[1, 2], [3, 4]]
output: 17
```

## Approach

Top: **occupied cells**. Sides: the **maximum of each row** and of each column.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

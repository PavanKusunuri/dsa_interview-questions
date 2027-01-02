# Surface Area of 3D Shapes

**Difficulty:** Easy · **Source:** [LeetCode 892](https://leetcode.com/problems/surface-area-of-3d-shapes/)

## Problem

Surface area of the shapes made by stacks of unit cubes.

## Example

```text
input:  [[1, 2], [3, 4]]
output: 34
```

## Approach

Each stack has `4v + 2` faces; each **shared side** with a neighbour hides twice the smaller height.

## Complexity

- Time: O(n^2)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

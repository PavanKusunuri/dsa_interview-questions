# Largest Triangle Area

**Difficulty:** Easy · **Source:** [LeetCode 812](https://leetcode.com/problems/largest-triangle-area/)

## Problem

Area of the largest triangle among the points.

## Example

```text
input:  [[0, 0], [0, 1], [1, 0], [0, 2], [2, 0]]
output: 2.0
```

## Approach

Try every triple with the **shoelace formula**.

## Complexity

- Time: O(n^3)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

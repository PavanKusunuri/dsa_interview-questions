# Trapping Rain Water II

**Difficulty:** Hard · **Source:** [LeetCode 407](https://leetcode.com/problems/trapping-rain-water-ii/)

## Problem

Water trapped by a 2D elevation map after rain.

## Example

```text
input:  [[1, 4, 3, 1, 3, 2], [3, 2, 1, 3, 2, 4], [2, 3, 3, 2, 3, 1]]
output: 4
```

## Approach

Start from the border in a **min-heap** and move inward: the lowest wall reached so far decides each neighbour's water level.

## Complexity

- Time: O(mn log mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

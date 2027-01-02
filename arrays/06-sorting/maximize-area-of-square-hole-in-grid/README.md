# Maximize Area of Square Hole in Grid

**Difficulty:** Medium · **Source:** [LeetCode 2943](https://leetcode.com/problems/maximize-area-of-square-hole-in-grid/)

## Problem

Largest square hole obtainable by removing bars from a grid.

## Example

```text
input:  2, 1, [2, 3], [2]
output: 4
```

## Approach

The hole side is limited by the **longest run of consecutive removable bars** in each direction.

## Complexity

- Time: O(h log h + v log v)
- Space: O(h + v)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

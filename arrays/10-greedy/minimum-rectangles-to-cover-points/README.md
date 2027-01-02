# Minimum Rectangles to Cover Points

**Difficulty:** Medium · **Source:** [LeetCode 3111](https://leetcode.com/problems/minimum-rectangles-to-cover-points/)

## Problem

Fewest width-`w` rectangles standing on the axis that cover all points.

## Example

```text
input:  [[2, 1], [1, 0], [1, 4], [1, 8], [3, 5], [4, 6]], 1
output: 2
```

## Approach

Only `x` matters: **open a rectangle at the leftmost uncovered point**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Maximum Profit of Operating a Centennial Wheel

**Difficulty:** Medium · **Source:** [LeetCode 1599](https://leetcode.com/problems/maximum-profit-of-operating-a-centennial-wheel/)

## Problem

How many rotations of a four-seat-per-gondola wheel maximise profit?

## Example

```text
input:  [8, 3], 5, 6
output: 3
```

## Approach

**Simulate** rotation by rotation and remember the first best profit.

## Complexity

- Time: O(total customers / 4 + n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

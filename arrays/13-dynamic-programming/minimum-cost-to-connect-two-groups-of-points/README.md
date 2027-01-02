# Minimum Cost to Connect Two Groups of Points

**Difficulty:** Hard · **Source:** [LeetCode 1595](https://leetcode.com/problems/minimum-cost-to-connect-two-groups-of-points/)

## Problem

Cheapest edges so every point in both groups has at least one connection.

## Example

```text
input:  [[15, 96], [36, 2]]
output: 17
```

## Approach

Give each first-group point one edge, tracking which second-group points are covered in a **bitmask**; cover the rest with their cheapest edge.

## Complexity

- Time: O(m n 2^n)
- Space: O(m 2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

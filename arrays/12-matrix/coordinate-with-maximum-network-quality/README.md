# Coordinate With Maximum Network Quality

**Difficulty:** Medium · **Source:** [LeetCode 1620](https://leetcode.com/problems/coordinate-with-maximum-network-quality/)

## Problem

Which integer point receives the strongest total signal?

## Example

```text
input:  [[1, 2, 5], [2, 1, 7], [3, 1, 9]], 2
output: [2, 1]
```

## Approach

Coordinates are tiny, so **try every point** in order, keeping the first best.

## Complexity

- Time: O(51^2 * t)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Maximize the Distance Between Points on a Square

**Difficulty:** Hard · **Source:** [LeetCode 3464](https://leetcode.com/problems/maximize-the-distance-between-points-on-a-square/)

## Problem

Largest minimum distance among `k` points chosen on a square's boundary.

## Example

```text
input:  2, [[0, 2], [2, 0], [2, 2], [0, 0]], 4
output: 2
```

## Approach

Unroll the boundary into a line (for `k >= 4` distances match it), **binary search** and greedily jump from every start.

## Complexity

- Time: O(n k log n log side)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

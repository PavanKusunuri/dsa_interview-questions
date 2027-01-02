# Check if the Rectangle Corner Is Reachable

**Difficulty:** Hard · **Source:** [LeetCode 3235](https://leetcode.com/problems/check-if-the-rectangle-corner-is-reachable/)

## Problem

Can you cross a rectangle from corner to corner without touching any circle?

## Example

```text
input:  3, 4, [[2, 1, 1]]
output: true
```

## Approach

Blocked exactly when overlapping circles **link the left/top side to the right/bottom side** (union-find).

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Best Reachable Tower

**Difficulty:** Medium · **Source:** [LeetCode 3809](https://leetcode.com/problems/best-reachable-tower/)

## Problem

Best reachable tower by quality, then smallest coordinates.

## Example

```text
input:  [[1, 2, 5], [2, 1, 7], [3, 1, 9]], [1, 1], 2
output: [3, 1]
```

## Approach

**Scan once**, keeping the best by (−quality, x, y).

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

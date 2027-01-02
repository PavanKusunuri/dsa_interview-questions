# The Skyline Problem

**Difficulty:** Hard · **Source:** [LeetCode 218](https://leetcode.com/problems/the-skyline-problem/)

## Problem

Return the key points of the skyline formed by rectangular buildings.

## Example

```text
input:  [[2, 9, 10], [3, 7, 15], [5, 12, 12], [15, 20, 10], [19, 24, 8]]
output: [[2, 10], [3, 15], [7, 12], [12, 0], [15, 10], [20, 8], [24, 0]]
```

## Approach

Sweep the x coordinates where something changes, keeping a **max-heap of live heights** and discarding expired ones.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

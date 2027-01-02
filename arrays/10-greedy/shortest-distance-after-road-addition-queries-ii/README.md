# Shortest Distance After Road Addition Queries II

**Difficulty:** Hard · **Source:** [LeetCode 3244](https://leetcode.com/problems/shortest-distance-after-road-addition-queries-ii/)

## Problem

Shortest path after each shortcut when shortcuts never cross (large input).

## Example

```text
input:  5, [[2, 4], [0, 2], [0, 4]]
output: [3, 2, 1]
```

## Approach

A shortcut **makes the cities under it useless**: delete them from a next-pointer chain once each.

## Complexity

- Time: O(n + q)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

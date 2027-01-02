# Minimum Reverse Operations

**Difficulty:** Hard · **Source:** [LeetCode 2612](https://leetcode.com/problems/minimum-reverse-operations/)

## Problem

Fewest reversals of length `k` to bring the single 1 to each position.

## Example

```text
input:  4, 0, [1, 2], 4
output: [0, -1, -1, 1]
```

## Approach

From `i` the reachable cells are **every other index in a range**; BFS with a "next unvisited" pointer.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

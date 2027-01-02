# Swim in Rising Water

**Difficulty:** Hard · **Source:** [LeetCode 778](https://leetcode.com/problems/swim-in-rising-water/)

## Problem

Earliest water level at which you can swim from the top-left to the bottom-right.

## Example

```text
input:  [[0, 2], [1, 3]]
output: 3
```

## Approach

**Dijkstra** where a path's cost is the highest cell on it.

## Complexity

- Time: O(n^2 log n)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

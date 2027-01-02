# Minimum Cost to Reach Destination in Time

**Difficulty:** Hard · **Source:** [LeetCode 1928](https://leetcode.com/problems/minimum-cost-to-reach-destination-in-time/)

## Problem

Cheapest fees to reach the last city within a time limit.

## Example

```text
input:  30, [[0, 1, 10], [1, 2, 10], [2, 5, 10], [0, 3, 1], [3, 4, 10], [4, 5, 15]], [5, 1, 2, 20, 20, 3]
output: 11
```

## Approach

**Dijkstra by fee**, revisiting a city only when it can be reached sooner.

## Complexity

- Time: O(e * maxTime * log) worst case
- Space: O(n + e)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

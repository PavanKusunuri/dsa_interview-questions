# Minimum Cost of a Path With Special Roads

**Difficulty:** Medium · **Source:** [LeetCode 2662](https://leetcode.com/problems/minimum-cost-of-a-path-with-special-roads/)

## Problem

Cheapest trip using Manhattan moves and one-way special roads.

## Example

```text
input:  [1, 1], [4, 5], [[1, 2, 3, 3, 2], [3, 4, 4, 5, 1]]
output: 5
```

## Approach

**Dijkstra over road endpoints**: from each, either walk to the target or take another road.

## Complexity

- Time: O(r^2 log r)
- Space: O(r^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

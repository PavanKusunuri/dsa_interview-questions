# Minimum Cost Path with Alternating Directions III

**Difficulty:** Hard · **Source:** [LeetCode 4003](https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-iii/)

## Problem

Cheapest walk when the favoured direction alternates and breaking it costs extra.

## Example

```text
input:  2, 2, [[5, 3], [1, 4]]
output: 8
```

## Approach

**Dijkstra over (cell, parity)**, including the option to wait.

## Complexity

- Time: O(mn log mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

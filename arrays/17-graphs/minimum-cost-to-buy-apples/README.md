# Minimum Cost to Buy Apples

**Difficulty:** Medium · **Source:** [LeetCode 2473](https://leetcode.com/problems/minimum-cost-to-buy-apples/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

For each city, find the cheapest way to travel somewhere, buy apples, and return (the return trip costs `k` times as much).

## Example

```text
input:  4, [[1, 2, 4], [2, 3, 2], [2, 4, 5], [3, 4, 1], [1, 3, 4]], [56, 42, 102, 301], 2
output: [54, 42, 48, 51]
```

## Approach

**Multi-source Dijkstra**: start every city at its apple price, with road weight `cost * (k + 1)`.

## Complexity

- Time: O((n + r) log n)
- Space: O(n + r)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

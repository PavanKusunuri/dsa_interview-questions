# Number of Orders in the Backlog

**Difficulty:** Medium · **Source:** [LeetCode 1801](https://leetcode.com/problems/number-of-orders-in-the-backlog/)

## Problem

Simulate an order book and count the unmatched orders.

## Example

```text
input:  [[10, 5, 0], [15, 2, 1], [25, 1, 1], [30, 4, 0]]
output: 6
```

## Approach

A **max-heap of buys and a min-heap of sells**; match the new order against the best opposite price.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

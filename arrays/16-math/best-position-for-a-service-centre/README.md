# Best Position for a Service Centre

**Difficulty:** Hard · **Source:** [LeetCode 1515](https://leetcode.com/problems/best-position-for-a-service-centre/)

## Problem

Smallest possible total distance from one point to all customers.

## Example

```text
input:  [[0, 1], [1, 0], [1, 2], [2, 1]]
output: 4.0
```

## Approach

The total distance is **convex**, so search: move the point in four directions, halving the step when none helps.

## Complexity

- Time: O(n log(range / precision))
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

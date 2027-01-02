# Car Pooling

**Difficulty:** Medium · **Source:** [LeetCode 1094](https://leetcode.com/problems/car-pooling/)

## Problem

Can a one-way car with `capacity` seats serve every trip `[passengers, from, to]`?

## Example

```text
input:  [[2, 1, 5], [3, 3, 7]], 4
output: false
```

## Approach

A **difference array over positions**; the running load must never exceed capacity.

## Complexity

- Time: O(n + range)
- Space: O(range)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

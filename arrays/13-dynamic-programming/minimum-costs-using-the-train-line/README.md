# Minimum Costs Using the Train Line

**Difficulty:** Hard · **Source:** [LeetCode 2361](https://leetcode.com/problems/minimum-costs-using-the-train-line/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Travel a line with regular and express routes; entering express costs `express_cost` extra, leaving is free. Return the cheapest cost to each stop.

## Example

```text
input:  [1, 6, 9, 5], [5, 2, 3, 10], 8
output: [1, 7, 14, 19]
```

## Approach

Keep the best cost **on each route**.

## Complexity

- Time: O(n)
- Space: O(1) extra

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

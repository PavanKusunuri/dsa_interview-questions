# Best Time to Buy and Sell Stock with Cooldown

**Difficulty:** Medium · **Source:** [LeetCode 309](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/)

## Problem

Best profit with unlimited trades and a one-day rest after each sale.

## Example

```text
input:  [1, 2, 3, 0, 2]
output: 3
```

## Approach

Three states: **holding, just sold, free**. Update them once per day.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

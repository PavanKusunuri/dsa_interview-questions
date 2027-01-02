# Best Time to Buy and Sell Stock with Transaction Fee

**Difficulty:** Medium · **Source:** [LeetCode 714](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/)

## Problem

Best profit with unlimited trades and a fee per trade.

## Example

```text
input:  [1, 3, 2, 8, 4, 9], 2
output: 8
```

## Approach

Two states, **holding or not**; pay the fee when selling.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

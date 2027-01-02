# Maximum Profit From Trading Stocks

**Difficulty:** Medium · **Source:** [LeetCode 2291](https://leetcode.com/problems/maximum-profit-from-trading-stocks/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Buy each stock at most once at `present[i]` and sell at `future[i]` within `budget`. Return the best profit.

## Example

```text
input:  [5, 4, 6, 2, 3], [8, 5, 4, 3, 5], 10
output: 6
```

## Approach

**0/1 knapsack** on money spent.

## Complexity

- Time: O(n * budget)
- Space: O(budget)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

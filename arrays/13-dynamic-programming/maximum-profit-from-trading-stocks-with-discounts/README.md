# Maximum Profit from Trading Stocks with Discounts

**Difficulty:** Hard · **Source:** [LeetCode 3562](https://leetcode.com/problems/maximum-profit-from-trading-stocks-with-discounts/)

## Problem

Best stock profit within a budget when a boss's purchase halves your price.

## Example

```text
input:  2, [1, 2], [4, 3], [[1, 2]], 3
output: 5
```

## Approach

**Tree knapsack** with two states per employee: whether the boss bought.

## Complexity

- Time: O(n B^2)
- Space: O(n B)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

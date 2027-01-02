# Minimum Money Required Before Transactions

**Difficulty:** Hard · **Source:** [LeetCode 2412](https://leetcode.com/problems/minimum-money-required-before-transactions/)

## Problem

Money needed to finish all transactions in the worst possible order.

## Example

```text
input:  [[2, 1], [5, 0], [4, 2]]
output: 10
```

## Approach

In the worst case all **losses come first**, then the transaction with the largest `min(cost, cashback)`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

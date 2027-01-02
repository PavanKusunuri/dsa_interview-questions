# Optimal Account Balancing

**Difficulty:** Hard · **Source:** [LeetCode 465](https://leetcode.com/problems/optimal-account-balancing/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Given transactions `[from, to, amount]`, return the fewest transfers that settle all debts.

## Example

```text
input:  [[0, 1, 10], [2, 0, 5]]
output: 2
```

## Approach

Only net balances matter. The answer is (people owing or owed) minus the **most disjoint zero-sum groups**, found by bitmask DP.

## Complexity

- Time: O(n 2^n)
- Space: O(2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

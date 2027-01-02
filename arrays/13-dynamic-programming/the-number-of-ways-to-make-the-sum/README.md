# The Number of Ways to Make the Sum

**Difficulty:** Medium · **Source:** [LeetCode 3183](https://leetcode.com/problems/the-number-of-ways-to-make-the-sum/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count ways to make `n` from unlimited coins of 1, 2 and 6 and at most two coins of value 4, modulo `10^9 + 7`.

## Example

```text
input:  4
output: 4
```

## Approach

Coin-change DP over the unlimited coins, then add the cases using **0, 1 or 2 fours**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Coin Change

**Difficulty:** Medium · **Source:** [LeetCode 322](https://leetcode.com/problems/coin-change/)

## Problem

Fewest coins (unlimited supply) making `amount`, or -1.

## Example

```text
input:  [1, 2, 5], 11
output: 3
```

## Approach

DP over amounts: **one coin plus the best** for the remainder.

## Complexity

- Time: O(amount * coins)
- Space: O(amount)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

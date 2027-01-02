# Coin Change II

**Difficulty:** Medium · **Source:** [LeetCode 518](https://leetcode.com/problems/coin-change-ii/)

## Problem

Count combinations of coins (unlimited supply) making `amount`.

## Example

```text
input:  5, [1, 2, 5]
output: 4
```

## Approach

Loop over **coins on the outside**, so each combination is counted once regardless of order.

## Complexity

- Time: O(amount * coins)
- Space: O(amount)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

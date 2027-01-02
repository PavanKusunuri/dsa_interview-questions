# Best Time to Buy and Sell Stock

**Difficulty:** Easy · **Source:** [LeetCode 121](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/)

## Problem

Pick one day to buy and a later day to sell. Return the largest profit, or 0.

## Example

```text
input:  [7, 1, 5, 3, 6, 4]
output: 5
```

## Approach

Keep the **cheapest price so far**; selling today earns `price - cheapest`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

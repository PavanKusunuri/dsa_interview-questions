# Best Time to Buy and Sell Stock V

**Difficulty:** Medium · **Source:** [LeetCode 3573](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-v/)

## Problem

Best profit from at most `k` long or short trades.

## Example

```text
input:  [1, 7, 9, 8, 2], 2
output: 14
```

## Approach

Stock DP with **free, long and short states** per number of trades, updated from high to low.

## Complexity

- Time: O(nk)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

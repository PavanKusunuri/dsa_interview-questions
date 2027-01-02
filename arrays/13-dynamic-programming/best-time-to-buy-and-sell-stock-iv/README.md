# Best Time to Buy and Sell Stock IV

**Difficulty:** Hard · **Source:** [LeetCode 188](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/)

## Problem

Best profit with at most `k` trades.

## Example

```text
input:  2, [2, 4, 1]
output: 2
```

## Approach

Keep the best **bought** and **sold** values for each trade count and update them per price.

## Complexity

- Time: O(n k)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

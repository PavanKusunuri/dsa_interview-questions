# Best Time to Buy and Sell Stock III

**Difficulty:** Hard · **Source:** [LeetCode 123](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/)

## Problem

Best profit with at most two trades.

## Example

```text
input:  [3, 3, 5, 0, 0, 3, 1, 4]
output: 6
```

## Approach

Track the best value of four states: after the **first buy, first sell, second buy, second sell**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

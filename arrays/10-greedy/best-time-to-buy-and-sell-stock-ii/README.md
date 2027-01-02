# Best Time to Buy and Sell Stock II

**Difficulty:** Medium · **Source:** [LeetCode 122](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/)

## Problem

You may trade as often as you like, holding one share at a time. Return the best profit.

## Example

```text
input:  [7, 1, 5, 3, 6, 4]
output: 7
```

## Approach

Every rise can be captured, so **add all upward steps**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

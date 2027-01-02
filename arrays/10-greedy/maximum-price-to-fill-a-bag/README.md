# Maximum Price to Fill a Bag

**Difficulty:** Medium · **Source:** [LeetCode 2548](https://leetcode.com/problems/maximum-price-to-fill-a-bag/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Items `[price, weight]` may be split. Return the best price of a bag filled exactly to `capacity`, or `-1`.

## Example

```text
input:  [[50, 1], [10, 8]], 5
output: 55.0
```

## Approach

**Fractional knapsack**: best price per weight first.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

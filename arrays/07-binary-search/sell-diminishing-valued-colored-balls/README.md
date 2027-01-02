# Sell Diminishing-Valued Colored Balls

**Difficulty:** Medium · **Source:** [LeetCode 1648](https://leetcode.com/problems/sell-diminishing-valued-colored-balls/)

## Problem

Sell `orders` balls, each worth the current count of its colour, for the most money.

## Example

```text
input:  [2, 5], 4
output: 14
```

## Approach

Binary search the **lowest price sold**; every colour sells down to it, and the leftover orders sell at that price.

## Complexity

- Time: O(n log max)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

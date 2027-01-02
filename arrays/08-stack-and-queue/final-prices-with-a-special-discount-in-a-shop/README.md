# Final Prices With a Special Discount in a Shop

**Difficulty:** Easy · **Source:** [LeetCode 1475](https://leetcode.com/problems/final-prices-with-a-special-discount-in-a-shop/)

## Problem

Discount each price by the next price that is not higher.

## Example

```text
input:  [8, 4, 6, 2, 3]
output: [4, 2, 4, 2, 3]
```

## Approach

A **stack of items still waiting** for their discount.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

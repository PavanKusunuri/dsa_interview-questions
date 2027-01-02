# Maximize Total Tastiness of Purchased Fruits

**Difficulty:** Medium · **Source:** [LeetCode 2431](https://leetcode.com/problems/maximize-total-tastiness-of-purchased-fruits/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Each fruit may be bought once; a coupon halves one fruit's price (rounded down). Maximise tastiness within `max_amount` and `max_coupons`.

## Example

```text
input:  [10, 20, 20], [5, 8, 8], 20, 1
output: 13
```

## Approach

**0/1 knapsack** over money and coupons.

## Complexity

- Time: O(n * amount * coupons)
- Space: O(amount * coupons)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

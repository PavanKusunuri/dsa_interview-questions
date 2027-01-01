# Apply a Discount to Prices

**Difficulty:** Medium · **Source:** [LeetCode 2288](https://leetcode.com/problems/apply-discount-to-prices/)

## Problem

Words that are `$` followed only by digits are prices. Reduce them by `discount` percent, with two decimals.

## Example

```text
input:  "there are $1 $2 and 5$ candies in the shop", 50
output: "there are $0.50 $1.00 and 5$ candies in the shop"
```

## Approach

`price * (100 - discount)` is the new price in **cents**, so no floating point is needed.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

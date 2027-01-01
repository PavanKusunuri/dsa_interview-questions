# Validate Coupon Codes

**Difficulty:** Easy · **Source:** [LeetCode 3606](https://leetcode.com/problems/coupon-code-validator/)

## Problem

Keep active coupons with a non-empty alphanumeric or underscore code and a known business line, sorted by line then code.

## Example

```text
input:  ["SAVE20", "", "PHARMA5", "SAVE@20"], ["restaurant", "grocery", "pharmacy", "restaurant"], [true, true, true, true]
output: ["PHARMA5", "SAVE20"]
```

## Approach

Filter, then sort by `(line rank, code)`.

## Complexity

- Time: O(n log n * L)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

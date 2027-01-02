# Apply Discount Every n Orders

**Difficulty:** Medium · **Source:** [LeetCode 1357](https://leetcode.com/problems/apply-discount-every-n-orders/)

## Problem

A till that discounts every `n`-th customer's bill.

## Example

```text
operations: ["Cashier", "get_bill", "get_bill", "get_bill", "get_bill", "get_bill", "get_bill", "get_bill"]
arguments:  [[3, 50, [1, 2, 3, 4, 5, 6, 7], [100, 200, 300, 400, 300, 200, 100]], [[1, 2], [1, 2]], [[3, 7], [10, 10]], [[1, 2, 3, 4, 5, 6, 7], [1, 1, 1, 1, 1, 1, 1]], [...
results:    [null, 500.0, 4000.0, 800.0, 4000.0, 4000.0, 7350.0, 2500.0]
```

## Approach

**Count customers** and look prices up in a map.

## Complexity

- Time: O(items) per bill
- Space: O(products)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

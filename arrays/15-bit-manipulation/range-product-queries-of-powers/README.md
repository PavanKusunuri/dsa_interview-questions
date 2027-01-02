# Range Product Queries of Powers

**Difficulty:** Medium · **Source:** [LeetCode 2438](https://leetcode.com/problems/range-product-queries-of-powers/)

## Problem

Products of ranges of the powers of two that sum to `n`.

## Example

```text
input:  15, [[0, 1], [2, 2], [0, 3]]
output: [2, 4, 64]
```

## Approach

The powers are the set bits of `n`; a product is **2 to the sum of exponents**, from prefix sums.

## Complexity

- Time: O(q log n)
- Space: O(log n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

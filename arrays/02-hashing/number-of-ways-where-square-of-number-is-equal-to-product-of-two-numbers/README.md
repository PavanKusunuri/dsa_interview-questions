# Number of Ways Where Square of Number Is Equal to Product of Two Numbers

**Difficulty:** Medium · **Source:** [LeetCode 1577](https://leetcode.com/problems/number-of-ways-where-square-of-number-is-equal-to-product-of-two-numbers/)

## Problem

Count triples where one number squared equals the product of two from the other array.

## Example

```text
input:  [7, 4], [5, 2, 8, 9]
output: 1
```

## Approach

For each square, count **pairs with that product** in one pass with a hash map.

## Complexity

- Time: O(nm)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

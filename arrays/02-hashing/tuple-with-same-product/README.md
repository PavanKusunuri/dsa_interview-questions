# Tuple with Same Product

**Difficulty:** Medium · **Source:** [LeetCode 1726](https://leetcode.com/problems/tuple-with-same-product/)

## Problem

Count ordered quadruples of distinct values with `a * b = c * d`.

## Example

```text
input:  [2, 3, 4, 6]
output: 8
```

## Approach

Count pairs per product; every two pairs with the same product give **8 orderings**.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

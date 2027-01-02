# Partition Array into Two Equal Product Subsets

**Difficulty:** Medium · **Source:** [LeetCode 3566](https://leetcode.com/problems/partition-array-into-two-equal-product-subsets/)

## Problem

Can distinct numbers be split into two groups that each multiply to `target`?

## Example

```text
input:  [3, 1, 6, 8, 4], 24
output: true
```

## Approach

The whole product must be `target^2`, and **some subset** must multiply to `target`.

## Complexity

- Time: O(n 2^n)
- Space: O(2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

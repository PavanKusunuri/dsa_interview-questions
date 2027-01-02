# Maximum Non Negative Product in a Matrix

**Difficulty:** Medium · **Source:** [LeetCode 1594](https://leetcode.com/problems/maximum-non-negative-product-in-a-matrix/)

## Problem

Largest non-negative product along a right/down path.

## Example

```text
input:  [[-1, -2, -3], [-2, -3, -3], [-3, -3, -2]]
output: -1
```

## Approach

A negative cell swaps extremes, so carry both the **largest and smallest product** to each cell.

## Complexity

- Time: O(mn)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

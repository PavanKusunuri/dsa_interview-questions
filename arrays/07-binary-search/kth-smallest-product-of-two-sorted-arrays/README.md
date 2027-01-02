# Kth Smallest Product of Two Sorted Arrays

**Difficulty:** Hard · **Source:** [LeetCode 2040](https://leetcode.com/problems/kth-smallest-product-of-two-sorted-arrays/)

## Problem

The `k`-th smallest product of one element from each sorted array.

## Example

```text
input:  [2, 5], [3, 4], 2
output: 8
```

## Approach

**Binary search the value**; for each `x` count partners with another binary search, from the side its sign dictates.

## Complexity

- Time: O(n log m log range)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

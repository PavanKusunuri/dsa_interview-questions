# Subarray Product Less Than K

**Difficulty:** Medium · **Source:** [LeetCode 713](https://leetcode.com/problems/subarray-product-less-than-k/)

## Problem

Count subarrays of positive integers whose product is less than `k`.

## Example

```text
input:  [10, 5, 2, 6], 100
output: 8
```

## Approach

Shrink the window while the product is too big; then **every start inside it** works for this right end.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Maximum Product Subarray

**Difficulty:** Medium · **Source:** [LeetCode 152](https://leetcode.com/problems/maximum-product-subarray/)

## Problem

Return the largest product of any non-empty contiguous subarray.

## Example

```text
input:  [2, 3, -2, 4]
output: 6
```

## Approach

A negative number turns the smallest product into the largest, so track **both** the max and min ending here.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Maximum Length of Subarray With Positive Product

**Difficulty:** Medium · **Source:** [LeetCode 1567](https://leetcode.com/problems/maximum-length-of-subarray-with-positive-product/)

## Problem

Longest subarray with a positive product.

## Example

```text
input:  [1, -2, -3, 4]
output: 4
```

## Approach

Track the longest **positive and negative** products ending here; a negative number swaps them.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

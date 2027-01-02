# Make Array Strictly Increasing

**Difficulty:** Hard · **Source:** [LeetCode 1187](https://leetcode.com/problems/make-array-strictly-increasing/)

## Problem

Fewest replacements from `arr2` that make `arr1` strictly increasing.

## Example

```text
input:  [1, 5, 3, 6, 7], [1, 3, 2, 4]
output: 1
```

## Approach

DP mapping **last value to the fewest operations**: keep the element if larger, or replace it with the next larger value of `arr2`.

## Complexity

- Time: O(n * n log m)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

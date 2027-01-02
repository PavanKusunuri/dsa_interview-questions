# Stable Subarrays With Equal Boundary and Interior Sum

**Difficulty:** Medium · **Source:** [LeetCode 3728](https://leetcode.com/problems/stable-subarrays-with-equal-boundary-and-interior-sum/)

## Problem

Count subarrays whose two ends each equal the sum between them.

## Example

```text
input:  [9, 3, 3, 3, 9]
output: 2
```

## Approach

Hash each left end by **(value, prefix sum it expects at the right end)**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

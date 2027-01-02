# Minimum Increments for Target Multiples in an Array

**Difficulty:** Hard · **Source:** [LeetCode 3444](https://leetcode.com/problems/minimum-increments-for-target-multiples-in-an-array/)

## Problem

Fewest increments so every target has a multiple among the numbers.

## Example

```text
input:  [1, 2, 3], [4]
output: 1
```

## Approach

**Bitmask DP** over targets: one number raised to a multiple of a subset's LCM covers that subset.

## Complexity

- Time: O(n 3^t)
- Space: O(2^t)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

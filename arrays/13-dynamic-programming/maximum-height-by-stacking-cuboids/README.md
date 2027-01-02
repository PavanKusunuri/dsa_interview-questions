# Maximum Height by Stacking Cuboids 

**Difficulty:** Hard · **Source:** [LeetCode 1691](https://leetcode.com/problems/maximum-height-by-stacking-cuboids/)

## Problem

Tallest stack of rotatable boxes where each fits on the one below in every dimension.

## Example

```text
input:  [[50, 45, 20], [95, 37, 53], [45, 23, 12]]
output: 190
```

## Approach

**Sort each box's sides** and use the longest as height, which is always optimal; then a longest chain DP.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

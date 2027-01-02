# Burst Balloons

**Difficulty:** Hard · **Source:** [LeetCode 312](https://leetcode.com/problems/burst-balloons/)

## Problem

Burst all balloons for the most coins; each earns the product with its current neighbours.

## Example

```text
input:  [3, 1, 5, 8]
output: 167
```

## Approach

Interval DP choosing the balloon burst **last** in each range, whose neighbours are then the range ends.

## Complexity

- Time: O(n^3)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

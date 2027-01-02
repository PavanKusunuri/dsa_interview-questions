# XOR After Range Multiplication Queries II

**Difficulty:** Hard · **Source:** [LeetCode 3655](https://leetcode.com/problems/xor-after-range-multiplication-queries-ii/)

## Problem

XOR of the array after stepped multiplication queries (large input).

## Example

```text
input:  [1, 1, 1], [[0, 2, 1, 4]]
output: 4
```

## Approach

**Square-root split**: apply large steps directly; batch small steps with a multiplicative difference array.

## Complexity

- Time: O((n + q) sqrt(n) + q log M)
- Space: O(n + q)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

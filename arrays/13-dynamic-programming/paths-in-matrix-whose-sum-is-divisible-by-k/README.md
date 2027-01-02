# Paths in Matrix Whose Sum Is Divisible by K

**Difficulty:** Hard · **Source:** [LeetCode 2435](https://leetcode.com/problems/paths-in-matrix-whose-sum-is-divisible-by-k/)

## Problem

Count right-and-down paths whose sum is divisible by `k`.

## Example

```text
input:  [[5, 2, 4], [3, 0, 5], [0, 7, 2]], 3
output: 2
```

## Approach

DP keeping the **number of paths per remainder** for each column.

## Complexity

- Time: O(mnk)
- Space: O(nk)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

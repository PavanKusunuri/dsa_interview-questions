# Minimum Incompatibility

**Difficulty:** Hard · **Source:** [LeetCode 1681](https://leetcode.com/problems/minimum-incompatibility/)

## Problem

Split into `k` equal groups of distinct values, minimising the sum of each group's spread.

## Example

```text
input:  [1, 2, 1, 4], 2
output: 4
```

## Approach

Bitmask DP: always fill the next group with the **lowest unused element** plus a choice of others.

## Complexity

- Time: O(2^n * C(n, n/k))
- Space: O(2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

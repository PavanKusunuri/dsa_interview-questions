# Minimum Operations to Make Array Modulo Alternating I

**Difficulty:** Medium · **Source:** [LeetCode 3937](https://leetcode.com/problems/minimum-operations-to-make-array-modulo-alternating-i/)

## Problem

Fewest unit steps so even and odd positions have two different remainders.

## Example

```text
input:  [1, 4, 2, 8], 3
output: 2
```

## Approach

Compute the **cost of every remainder** for each parity, then take the best distinct pair.

## Complexity

- Time: O(nk + k^2)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

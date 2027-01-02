# Constructing Two Increasing Arrays

**Difficulty:** Hard · **Source:** [LeetCode 3269](https://leetcode.com/problems/constructing-two-increasing-arrays/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Replace each `0` with an even and each `1` with an odd positive integer, using no number twice, so both arrays strictly increase. Minimise the largest number.

## Example

```text
input:  [], [1, 0, 1, 1]
output: 5
```

## Approach

DP over **prefix lengths**: the next number is the smallest larger one of the needed parity.

## Complexity

- Time: O(mn)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Minimum Time For K Virus Variants to Spread

**Difficulty:** Hard · **Source:** [LeetCode 1956](https://leetcode.com/problems/minimum-time-for-k-virus-variants-to-spread/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Each virus variant starts at a point and spreads one step per day in four directions. Return the first day some cell holds at least `k` variants.

## Example

```text
input:  [[1, 1], [6, 1]], 2
output: 3
```

## Approach

Coordinates are at most 100, so **try every cell**: its day is the `k`-th smallest Manhattan distance.

## Complexity

- Time: O(100^2 n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

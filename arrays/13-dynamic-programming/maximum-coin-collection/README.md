# Maximum Coin Collection 

**Difficulty:** Medium · **Source:** [LeetCode 3466](https://leetcode.com/problems/maximum-coin-collection/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Drive a stretch of a two-lane road, entering and leaving anywhere, starting in lane 1 and changing lanes at most twice. Return the most coins (at least one mile).

## Example

```text
input:  [1, -2, -10, 3], [-5, 10, 0, 1]
output: 14
```

## Approach

Kadane with **three states**: 0, 1 or 2 lane changes used, which also fixes the lane.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

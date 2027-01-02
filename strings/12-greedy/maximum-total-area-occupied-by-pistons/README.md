# Best Moment for a Set of Pistons

**Difficulty:** Hard · **Source:** [LeetCode 3279](https://leetcode.com/problems/maximum-total-area-occupied-by-pistons/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Pistons move one unit per second between 0 and `height`, reversing at the ends. Maximise the sum of their positions over time.

## Example

```text
input:  5, [2, 5], "UD"
output: 7
```

## Approach

The sum changes linearly, and its **slope changes only when some piston turns**. Sort the turn times of one full cycle and sweep.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Sort Transformed Array

**Difficulty:** Medium · **Source:** [LeetCode 360](https://leetcode.com/problems/sort-transformed-array/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Apply `a x^2 + b x + c` to a sorted array and return the results in sorted order.

## Example

```text
input:  [-4, -2, 2, 4], 1, 3, 5
output: [3, 9, 15, 33]
```

## Approach

A parabola's extremes sit at the **two ends**, so merge inward from both, filling from the back or front by the sign of `a`.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Finding the Number of Visible Mountains

**Difficulty:** Medium · **Source:** [LeetCode 2345](https://leetcode.com/problems/finding-the-number-of-visible-mountains/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A mountain with peak `(x, y)` is a right isosceles triangle on the x-axis. Count peaks not covered by (or on the edge of) another mountain.

## Example

```text
input:  [[2, 2], [6, 3], [5, 4]]
output: 2
```

## Approach

Each is the interval `[x - y, x + y]`; count intervals **not contained** in another (duplicates hide each other).

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

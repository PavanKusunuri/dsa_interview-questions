# Maximum Number of Intersections on the Chart

**Difficulty:** Hard · **Source:** [LeetCode 3009](https://leetcode.com/problems/maximum-number-of-intersections-on-the-chart/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A line chart joins points `(i, y[i])` (neighbours differ). Return the most times a horizontal line can cross it.

## Example

```text
input:  [1, 2, 1, 2, 1, 3, 2]
output: 5
```

## Approach

Double the heights so **half-integer lines** exist, and sweep each segment as half-open so shared points count once.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

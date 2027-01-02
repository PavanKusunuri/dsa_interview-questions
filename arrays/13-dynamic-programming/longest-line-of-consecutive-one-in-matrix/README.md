# Longest Line of Consecutive One in Matrix

**Difficulty:** Medium · **Source:** [LeetCode 562](https://leetcode.com/problems/longest-line-of-consecutive-one-in-matrix/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the longest line of consecutive ones in a binary matrix: horizontal, vertical, diagonal or anti-diagonal.

## Example

```text
input:  [[0, 1, 1, 0], [0, 1, 1, 0], [0, 0, 0, 1]]
output: 3
```

## Approach

Each cell **extends the four lines** ending at its earlier neighbours.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Lonely Pixel II

**Difficulty:** Medium · **Source:** [LeetCode 533](https://leetcode.com/problems/lonely-pixel-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count black pixels whose row and column each have exactly `target` black pixels, with all rows that are black in that column identical.

## Example

```text
input:  [["W", "B", "W", "B", "B", "W"], ["W", "B", "W", "B", "B", "W"], ["W", "B", "W", "B", "B", "W"], ["W", "W", "B", "W", "B", "W"]], 3
output: 6
```

## Approach

A column qualifies when it has `target` blacks and **one row pattern occurring `target` times** covers them.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

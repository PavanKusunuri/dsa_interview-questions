# Flatten 2D Vector

**Difficulty:** Medium · **Source:** [LeetCode 251](https://leetcode.com/problems/flatten-2d-vector/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Design an iterator over a 2D vector with `next()` and `has_next()`.

## Example

```text
operations: ["Vector2D", "next", "next", "next", "has_next", "next", "has_next"]
arguments:  [[[[1, 2], [3], [4]]], [], [], [], [], [], []]
results:    [null, 1, 2, 3, true, 4, false]
```

## Approach

Keep a **row and column cursor**, skipping empty rows before each call.

## Complexity

- Time: O(1) amortised
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

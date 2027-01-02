# Convex Polygon

**Difficulty:** Medium · **Source:** [LeetCode 469](https://leetcode.com/problems/convex-polygon/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Given the vertices of a simple polygon in order, is it convex?

## Example

```text
input:  [[0, 0], [0, 5], [5, 5], [5, 0]]
output: true
```

## Approach

All non-zero **cross products of consecutive edges** must have the same sign.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

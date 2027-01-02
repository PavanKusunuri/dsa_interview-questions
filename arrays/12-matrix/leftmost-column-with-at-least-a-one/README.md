# Leftmost Column with at Least a One

**Difficulty:** Medium · **Source:** [LeetCode 1428](https://leetcode.com/problems/leftmost-column-with-at-least-a-one/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Every row of a binary matrix is sorted. Using only `get(row, col)` and `dimensions()`, return the leftmost column containing a `1`, or `-1`.

## Example

```text
input:  [[0, 0], [1, 1]]
output: 0
```

## Approach

**Staircase walk** from the top-right: step left on a 1, down on a 0.

## Complexity

- Time: O(m + n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

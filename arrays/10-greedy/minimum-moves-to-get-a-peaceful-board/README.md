# Minimum Moves to Get a Peaceful Board

**Difficulty:** Medium · **Source:** [LeetCode 3189](https://leetcode.com/problems/minimum-moves-to-get-a-peaceful-board/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Move rooks one step at a time (never onto each other) until each row and column holds exactly one. Return the fewest moves.

## Example

```text
input:  [[0, 0], [1, 0], [1, 1]]
output: 3
```

## Approach

Rows and columns are independent: **sort each coordinate** and match it to `0..n-1`.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

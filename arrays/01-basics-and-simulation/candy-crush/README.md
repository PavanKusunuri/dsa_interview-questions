# Candy Crush

**Difficulty:** Medium · **Source:** [LeetCode 723](https://leetcode.com/problems/candy-crush/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Crush every run of 3 or more equal candies (rows and columns, all at once), let the rest fall, and repeat until stable. Return the board.

## Example

```text
input:  [[1, 1, 1], [2, 3, 4]]
output: [[0, 0, 0], [2, 3, 4]]
```

## Approach

**Mark, erase, drop** until a round marks nothing.

## Complexity

- Time: O((mn)^2) worst case
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

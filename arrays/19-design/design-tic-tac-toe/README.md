# Design Tic-Tac-Toe

**Difficulty:** Medium · **Source:** [LeetCode 348](https://leetcode.com/problems/design-tic-tac-toe/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Design tic-tac-toe on an `n x n` board; `move(row, col, player)` returns the winner (`1` or `2`) or `0`.

## Example

```text
operations: ["TicTacToe", "move", "move", "move", "move", "move", "move", "move"]
arguments:  [[3], [0, 0, 1], [0, 2, 2], [2, 2, 1], [1, 1, 2], [2, 0, 1], [1, 0, 2], [2, 1, 1]]
results:    [null, 0, 0, 0, 0, 0, 0, 1]
```

## Approach

Keep a **signed count per row, column and diagonal**; reaching `n` in size wins.

## Complexity

- Time: O(1) per move
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

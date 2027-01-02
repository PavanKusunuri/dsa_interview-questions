# Design Snake Game

**Difficulty:** Medium · **Source:** [LeetCode 353](https://leetcode.com/problems/design-snake-game/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Design the Snake game on a `width x height` screen. `move(direction)` (`U`, `D`, `L`, `R`) returns the score, or `-1` when the snake hits a wall or itself.

## Example

```text
operations: ["SnakeGame", "move", "move", "move", "move", "move", "move"]
arguments:  [[3, 2, [[1, 2], [0, 1]]], ["R"], ["D"], ["R"], ["U"], ["L"], ["U"]]
results:    [null, 0, 0, 1, 1, 2, -1]
```

## Approach

A **deque for the body and a set** for collisions; the tail moves away before the head is tested.

## Complexity

- Time: O(1) per move
- Space: O(snake)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

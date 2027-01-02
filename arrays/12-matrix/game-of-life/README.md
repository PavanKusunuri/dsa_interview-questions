# Game of Life

**Difficulty:** Medium · **Source:** [LeetCode 289](https://leetcode.com/problems/game-of-life/)

## Problem

Advance Conway's Game of Life by one step, in place.

## Example

```text
input:      [[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]]
after call: [[0, 0, 0], [1, 0, 1], [0, 1, 1], [0, 1, 0]]
```

## Approach

Store the next state in the **second bit** of each cell so neighbours can still read the old state, then shift.

## Complexity

- Time: O(m n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

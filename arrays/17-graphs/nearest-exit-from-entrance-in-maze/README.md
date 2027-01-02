# Nearest Exit from Entrance in Maze

**Difficulty:** Medium · **Source:** [LeetCode 1926](https://leetcode.com/problems/nearest-exit-from-entrance-in-maze/)

## Problem

Fewest steps from the entrance to another opening on the maze border.

## Example

```text
input:  [["+", "+", ".", "+"], [".", ".", ".", "+"], ["+", "+", "+", "."]], [1, 2]
output: 1
```

## Approach

**BFS** from the entrance until a border cell is reached.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

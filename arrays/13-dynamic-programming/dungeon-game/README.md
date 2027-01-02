# Dungeon Game

**Difficulty:** Hard · **Source:** [LeetCode 174](https://leetcode.com/problems/dungeon-game/)

## Problem

Minimum starting health to walk right or down to the exit without dropping to zero.

## Example

```text
input:  [[-2, -3, 3], [-5, -10, 1], [10, 30, -5]]
output: 7
```

## Approach

Solve **backwards from the exit**: health needed at a cell is the cheaper next requirement minus the cell value, at least 1.

## Complexity

- Time: O(m n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

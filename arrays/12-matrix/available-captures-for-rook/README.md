# Available Captures for Rook

**Difficulty:** Easy · **Source:** [LeetCode 999](https://leetcode.com/problems/available-captures-for-rook/)

## Problem

Count the pawns a rook can capture.

## Example

```text
input:  [[".", ".", ".", ".", ".", ".", ".", "."], [".", ".", ".", "p", ".", ".", ".", "."], [".", ".", ".", "R", ".", ".", ".", "p"], [".", ".", ".", ".", ".", ".",...
output: 3
```

## Approach

**Walk from the rook in four directions** until hitting a piece.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

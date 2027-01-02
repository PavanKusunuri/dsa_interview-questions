# Check if Move is Legal

**Difficulty:** Medium · **Source:** [LeetCode 1958](https://leetcode.com/problems/check-if-move-is-legal/)

## Problem

Is placing a piece a legal move that closes a line of the opponent's pieces?

## Example

```text
input:  [[".", ".", ".", "B", ".", ".", ".", "."], [".", ".", ".", "W", ".", ".", ".", "."], [".", ".", ".", "W", ".", ".", ".", "."], [".", ".", ".", "W", ".", ".",..., 4, 3, "B"
output: true
```

## Approach

**Walk each of eight directions**: need one or more opposite pieces followed by your own.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

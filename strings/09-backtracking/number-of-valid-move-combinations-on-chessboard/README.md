# Valid Move Combinations on a Chessboard

**Difficulty:** Hard · **Source:** [LeetCode 2056](https://leetcode.com/problems/number-of-valid-move-combinations-on-chessboard/)

## Problem

Rooks, queens and bishops each pick a destination and move one square per second. Count choices where no two ever share a square at the same time.

## Example

```text
input:  ["rook"], [[1, 1]]
output: 15
```

## Approach

**Backtrack** piece by piece over every direction and distance (including staying), and compare the timelines with pieces already placed.

## Complexity

- Time: O((moves per piece)^n * n * 8)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

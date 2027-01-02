# Transform to Chessboard

**Difficulty:** Hard · **Source:** [LeetCode 782](https://leetcode.com/problems/transform-to-chessboard/)

## Problem

Fewest row and column swaps that turn a binary grid into a chessboard.

## Example

```text
input:  [[0, 1, 1, 0], [0, 1, 1, 0], [1, 0, 0, 1], [1, 0, 0, 1]]
output: 2
```

## Approach

Possible only if every row equals the first or its complement, and counts are balanced. Then count the **misplaced positions** of the first row and first column.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

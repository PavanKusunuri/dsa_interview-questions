# Battleships in a Board

**Difficulty:** Medium · **Source:** [LeetCode 419](https://leetcode.com/problems/battleships-in-a-board/)

## Problem

Count battleships (straight, non-touching lines of `X`) on a board.

## Example

```text
input:  [["X", ".", ".", "X"], [".", ".", ".", "X"], [".", ".", ".", "X"]]
output: 2
```

## Approach

Count only each ship's **first cell**: one with no `X` above or to the left.

## Complexity

- Time: O(mn)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

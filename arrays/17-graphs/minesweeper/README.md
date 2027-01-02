# Minesweeper

**Difficulty:** Medium · **Source:** [LeetCode 529](https://leetcode.com/problems/minesweeper/)

## Problem

Apply one Minesweeper click to the board.

## Example

```text
input:  [["E", "E", "E", "E", "E"], ["E", "E", "M", "E", "E"], ["E", "E", "E", "E", "E"], ["E", "E", "E", "E", "E"]], [3, 0]
output: [["B", "1", "E", "1", "B"], ["B", "1", "M", "1", "B"], ["B", "1", "1", "1", "B"], ["B", "B", "B", "B", "B"]]
```

## Approach

A mine ends the game; otherwise **flood from the click**, spreading only through squares with no adjacent mine.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

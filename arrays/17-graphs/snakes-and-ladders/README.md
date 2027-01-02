# Snakes and Ladders

**Difficulty:** Medium · **Source:** [LeetCode 909](https://leetcode.com/problems/snakes-and-ladders/)

## Problem

Fewest die rolls to reach the last square of a snakes-and-ladders board.

## Example

```text
input:  [[-1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1], [-1, 35, -1, -1, 13, -1], [-1, -1, -1, -1, -1, -1], [-1, 15, -1, -1, -1, -1]]
output: 4
```

## Approach

**BFS over square numbers**, converting a number to its row and column in the zig-zag layout.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

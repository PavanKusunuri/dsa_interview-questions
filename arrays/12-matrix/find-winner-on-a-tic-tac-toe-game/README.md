# Find Winner on a Tic Tac Toe Game

**Difficulty:** Easy · **Source:** [LeetCode 1275](https://leetcode.com/problems/find-winner-on-a-tic-tac-toe-game/)

## Problem

Report the winner of a tic-tac-toe game from its moves.

## Example

```text
input:  [[0, 0], [2, 0], [1, 1], [2, 1], [2, 2]]
output: "A"
```

## Approach

Keep **running sums per line**, adding 1 for A and -1 for B; a total of 3 wins.

## Complexity

- Time: O(moves)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

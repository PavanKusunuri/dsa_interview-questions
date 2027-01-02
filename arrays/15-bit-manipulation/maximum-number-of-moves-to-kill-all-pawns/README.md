# Maximum Number of Moves to Kill All Pawns

**Difficulty:** Hard · **Source:** [LeetCode 3283](https://leetcode.com/problems/maximum-number-of-moves-to-kill-all-pawns/)

## Problem

Total knight moves when two players alternately choose which pawn to capture.

## Example

```text
input:  1, 1, [[0, 0]]
output: 4
```

## Approach

**BFS for pairwise distances**, then minimax over (remaining pawns, knight position).

## Complexity

- Time: O(n * 50^2 + 2^n * n^2)
- Space: O(2^n * n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

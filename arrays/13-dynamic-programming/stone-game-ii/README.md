# Stone Game II

**Difficulty:** Medium · **Source:** [LeetCode 1140](https://leetcode.com/problems/stone-game-ii/)

## Problem

Players take the first `X <= 2M` piles. How many stones does the first player get?

## Example

```text
input:  [2, 7, 9, 4, 4]
output: 10
```

## Approach

DP on **(start, M)**: you get the remaining total minus the best the opponent can get.

## Complexity

- Time: O(n^3)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

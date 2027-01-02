# Find The First Player to win K Games in a Row

**Difficulty:** Medium · **Source:** [LeetCode 3175](https://leetcode.com/problems/find-the-first-player-to-win-k-games-in-a-row/)

## Problem

First player to win `k` games in a row in a queue.

## Example

```text
input:  [4, 2, 6, 3, 9], 2
output: 2
```

## Approach

**One pass** suffices; after it the strongest player wins forever.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

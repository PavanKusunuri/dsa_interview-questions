# Jump Game II

**Difficulty:** Medium · **Source:** [LeetCode 45](https://leetcode.com/problems/jump-game-ii/)

## Problem

Fewest jumps to reach the last index.

## Example

```text
input:  [2, 3, 1, 1, 4]
output: 2
```

## Approach

Treat it as **BFS by layers**: when you pass the end of the current jump's range, take another jump to the farthest point seen.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Minimum Jumps to Reach Home

**Difficulty:** Medium · **Source:** [LeetCode 1654](https://leetcode.com/problems/minimum-jumps-to-reach-home/)

## Problem

Fewest jumps home when jumping forward `a` or back `b`, never back twice in a row.

## Example

```text
input:  [14, 4, 18, 1, 15], 3, 15, 9
output: 3
```

## Approach

BFS over **(position, whether the last jump was back)**; positions beyond about 6000 are never useful.

## Complexity

- Time: O(limit)
- Space: O(limit)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

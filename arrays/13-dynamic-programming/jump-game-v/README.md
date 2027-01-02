# Jump Game V

**Difficulty:** Hard · **Source:** [LeetCode 1340](https://leetcode.com/problems/jump-game-v/)

## Problem

Longest chain of downward jumps of length at most `d` that cannot pass over anything as tall.

## Example

```text
input:  [6, 4, 14, 6, 8, 13, 9, 7, 10, 6, 12], 2
output: 4
```

## Approach

Process indices **from lowest to highest**; each one extends the best chain among the lower cells it can see.

## Complexity

- Time: O(n log n + nd)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

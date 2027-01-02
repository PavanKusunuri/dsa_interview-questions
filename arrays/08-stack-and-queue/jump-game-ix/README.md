# Jump Game IX

**Difficulty:** Medium · **Source:** [LeetCode 3660](https://leetcode.com/problems/jump-game-ix/)

## Problem

Largest value reachable from each index by the allowed jumps.

## Example

```text
input:  [2, 1, 3]
output: [2, 2, 3]
```

## Approach

Blocks split where **everything left is at most everything right**; each block shares its maximum.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

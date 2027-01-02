# Jump Game IV

**Difficulty:** Hard · **Source:** [LeetCode 1345](https://leetcode.com/problems/jump-game-iv/)

## Problem

Fewest jumps to the last index, moving one step or to any equal value.

## Example

```text
input:  [100, -23, -23, 404, 100, 23, 23, 23, 3, 404]
output: 3
```

## Approach

BFS, **deleting each value group after its first use** so it is scanned only once.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

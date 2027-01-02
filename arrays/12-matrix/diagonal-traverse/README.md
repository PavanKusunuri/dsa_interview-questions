# Diagonal Traverse

**Difficulty:** Medium · **Source:** [LeetCode 498](https://leetcode.com/problems/diagonal-traverse/)

## Problem

Read a matrix along its diagonals, alternating direction.

## Example

```text
input:  [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
output: [1, 2, 4, 7, 5, 3, 6, 8, 9]
```

## Approach

Cells on one diagonal share **`r + c`**; reverse every even one.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

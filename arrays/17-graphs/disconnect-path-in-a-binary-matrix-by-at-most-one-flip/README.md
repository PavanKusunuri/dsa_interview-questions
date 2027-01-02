# Disconnect Path in a Binary Matrix by at Most One Flip

**Difficulty:** Medium · **Source:** [LeetCode 2556](https://leetcode.com/problems/disconnect-path-in-a-binary-matrix-by-at-most-one-flip/)

## Problem

Can flipping one cell cut all right-and-down paths?

## Example

```text
input:  [[1, 1, 1], [1, 0, 0], [1, 1, 1]]
output: true
```

## Approach

Find a path and **erase its inner cells**; if a second path still exists, one flip is not enough.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

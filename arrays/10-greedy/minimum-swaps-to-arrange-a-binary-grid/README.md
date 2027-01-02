# Minimum Swaps to Arrange a Binary Grid

**Difficulty:** Medium · **Source:** [LeetCode 1536](https://leetcode.com/problems/minimum-swaps-to-arrange-a-binary-grid/)

## Problem

Fewest adjacent row swaps so that all cells above the diagonal are zero.

## Example

```text
input:  [[0, 0, 1], [1, 1, 0], [1, 0, 0]]
output: 3
```

## Approach

Row `i` needs `n - 1 - i` **trailing zeros**; bring up the nearest row that has enough.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

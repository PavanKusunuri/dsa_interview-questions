# Diagonal Traverse II

**Difficulty:** Medium · **Source:** [LeetCode 1424](https://leetcode.com/problems/diagonal-traverse-ii/)

## Problem

Read a jagged 2D list diagonal by diagonal, going up and to the right.

## Example

```text
input:  [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
output: [1, 4, 2, 7, 5, 3, 8, 6, 9]
```

## Approach

Bucket cells by **`r + c`**, visiting rows from the bottom up.

## Complexity

- Time: O(total)
- Space: O(total)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

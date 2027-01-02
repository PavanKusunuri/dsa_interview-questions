# Search a 2D Matrix II

**Difficulty:** Medium · **Source:** [LeetCode 240](https://leetcode.com/problems/search-a-2d-matrix-ii/)

## Problem

Search a matrix that is sorted along every row and every column.

## Example

```text
input:  [[1, 4, 7, 11, 15], [2, 5, 8, 12, 19], [3, 6, 9, 16, 22], [10, 13, 14, 17, 24], [18, 21, 23, 26, 30]], 5
output: true
```

## Approach

Start at the **top-right corner**: a larger value rules out its column, a smaller one its row.

## Complexity

- Time: O(m + n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

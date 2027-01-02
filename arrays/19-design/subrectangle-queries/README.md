# Subrectangle Queries

**Difficulty:** Medium · **Source:** [LeetCode 1476](https://leetcode.com/problems/subrectangle-queries/)

## Problem

Update rectangles of a matrix and read single cells.

## Example

```text
operations: ["SubrectangleQueries", "get_value", "update_subrectangle", "get_value", "get_value", "update_subrectangle", "get_value", "get_value"]
arguments:  [[[[1, 2, 1], [4, 3, 4], [3, 2, 1], [1, 1, 1]]], [0, 2], [0, 0, 3, 2, 5], [0, 2], [3, 1], [3, 0, 3, 2, 10], [3, 1], [0, 2]]
results:    [null, 1, null, 5, 5, null, 10, 5]
```

## Approach

With few operations, **log the updates** and answer a read from the newest one covering the cell.

## Complexity

- Time: O(1) update, O(u) read
- Space: O(u)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

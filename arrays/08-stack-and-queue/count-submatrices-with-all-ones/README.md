# Count Submatrices With All Ones

**Difficulty:** Medium · **Source:** [LeetCode 1504](https://leetcode.com/problems/count-submatrices-with-all-ones/)

## Problem

Count submatrices made entirely of ones.

## Example

```text
input:  [[1, 0, 1], [1, 1, 0], [1, 1, 0]]
output: 13
```

## Approach

Treat each row as the base of a **histogram**; a monotonic stack counts rectangles ending at each column.

## Complexity

- Time: O(mn)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

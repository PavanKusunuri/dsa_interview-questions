# Minimum Falling Path Sum

**Difficulty:** Medium · **Source:** [LeetCode 931](https://leetcode.com/problems/minimum-falling-path-sum/)

## Problem

Minimum sum of a path going down one row at a time, shifting at most one column.

## Example

```text
input:  [[2, 1, 3], [6, 5, 4], [7, 8, 9]]
output: 13
```

## Approach

Row by row, add the **best of the three** cells above.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

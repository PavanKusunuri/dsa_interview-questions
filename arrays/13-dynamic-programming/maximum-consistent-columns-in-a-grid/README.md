# Maximum Consistent Columns in a Grid

**Difficulty:** Hard · **Source:** [LeetCode 3989](https://leetcode.com/problems/maximum-consistent-columns-in-a-grid/)

## Problem

Most columns to keep so neighbouring kept columns differ by at most `limit`.

## Example

```text
input:  [[-2, 0, 3]], 2
output: 2
```

## Approach

**Longest chain** DP over columns, comparing whole columns.

## Complexity

- Time: O(n^2 m)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

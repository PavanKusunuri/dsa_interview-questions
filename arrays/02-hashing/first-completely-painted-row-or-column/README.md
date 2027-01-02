# First Completely Painted Row or Column

**Difficulty:** Medium · **Source:** [LeetCode 2661](https://leetcode.com/problems/first-completely-painted-row-or-column/)

## Problem

First painting step that completes a row or a column.

## Example

```text
input:  [1, 3, 4, 2], [[1, 4], [2, 3]]
output: 2
```

## Approach

Map each value to its cell and **count paint per row and column**.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

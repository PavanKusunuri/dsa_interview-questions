# Pascal's Triangle II

**Difficulty:** Easy · **Source:** [LeetCode 119](https://leetcode.com/problems/pascals-triangle-ii/)

## Problem

Return row `rowIndex` of Pascal's triangle.

## Example

```text
input:  3
output: [1, 3, 3, 1]
```

## Approach

Update one row **from right to left** so each value still sees its old left neighbour.

## Complexity

- Time: O(k^2)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

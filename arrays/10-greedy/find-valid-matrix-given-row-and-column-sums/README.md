# Find Valid Matrix Given Row and Column Sums

**Difficulty:** Medium · **Source:** [LeetCode 1605](https://leetcode.com/problems/find-valid-matrix-given-row-and-column-sums/)

## Problem

Build any non-negative matrix with the given row and column sums.

## Example

```text
input:  [3, 8], [4, 7]
output: [[3, 0], [1, 7]]   (other answers may also be valid)
```

## Approach

Fill greedily from the top left: put **the smaller of the remaining row and column sums**, which finishes one of the two.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

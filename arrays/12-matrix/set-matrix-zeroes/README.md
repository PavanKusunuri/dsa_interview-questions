# Set Matrix Zeroes

**Difficulty:** Medium · **Source:** [LeetCode 73](https://leetcode.com/problems/set-matrix-zeroes/)

## Problem

If a cell is zero, zero its whole row and column, in place.

## Example

```text
input:      [[1, 1, 1], [1, 0, 1], [1, 1, 1]]
after call: [[1, 0, 1], [0, 0, 0], [1, 0, 1]]
```

## Approach

Use the **first row and column as markers**, remembering separately whether they themselves held a zero.

## Complexity

- Time: O(m n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

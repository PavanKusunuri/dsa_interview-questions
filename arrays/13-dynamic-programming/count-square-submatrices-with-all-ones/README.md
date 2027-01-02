# Count Square Submatrices with All Ones

**Difficulty:** Medium · **Source:** [LeetCode 1277](https://leetcode.com/problems/count-square-submatrices-with-all-ones/)

## Problem

Count all square submatrices made of ones.

## Example

```text
input:  [[0, 1, 1, 1], [1, 1, 1, 1], [0, 1, 1, 1]]
output: 15
```

## Approach

The number of squares ending at a cell is **one plus the minimum** of its three neighbours' counts.

## Complexity

- Time: O(mn)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Increment Submatrices by One

**Difficulty:** Medium · **Source:** [LeetCode 2536](https://leetcode.com/problems/increment-submatrices-by-one/)

## Problem

Apply many add-one operations on submatrices.

## Example

```text
input:  3, [[1, 1, 2, 2], [0, 0, 1, 1]]
output: [[1, 1, 0], [1, 2, 1], [0, 1, 1]]
```

## Approach

**2D difference array**: mark the four corners, then take prefix sums.

## Complexity

- Time: O(q + n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

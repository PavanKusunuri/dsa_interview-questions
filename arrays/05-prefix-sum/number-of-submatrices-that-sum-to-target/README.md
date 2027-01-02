# Number of Submatrices That Sum to Target

**Difficulty:** Hard · **Source:** [LeetCode 1074](https://leetcode.com/problems/number-of-submatrices-that-sum-to-target/)

## Problem

Count submatrices whose sum equals `target`.

## Example

```text
input:  [[0, 1, 0], [1, 1, 1], [0, 1, 0]], 0
output: 4
```

## Approach

Fix a pair of rows, collapse the columns, and count **subarrays with the target sum** using a prefix map.

## Complexity

- Time: O(m^2 n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

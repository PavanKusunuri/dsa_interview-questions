# Find Triangular Sum of an Array

**Difficulty:** Medium · **Source:** [LeetCode 2221](https://leetcode.com/problems/find-triangular-sum-of-an-array/)

## Problem

Repeatedly add neighbouring digits mod 10 until one remains.

## Example

```text
input:  [1, 2, 3, 4, 5]
output: 8
```

## Approach

**Simulate** row by row, in place.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

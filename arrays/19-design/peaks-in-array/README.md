# Peaks in Array

**Difficulty:** Hard · **Source:** [LeetCode 3187](https://leetcode.com/problems/peaks-in-array/)

## Problem

Count peaks in a range while elements change.

## Example

```text
input:  [3, 1, 4, 2, 5], [[2, 3, 4], [1, 0, 4]]
output: [0]
```

## Approach

A **Fenwick tree of peak flags**; a change only affects three positions.

## Complexity

- Time: O((n + q) log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

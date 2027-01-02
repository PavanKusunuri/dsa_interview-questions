# Arithmetic Slices

**Difficulty:** Medium · **Source:** [LeetCode 413](https://leetcode.com/problems/arithmetic-slices/)

## Problem

Count subarrays of length at least three with a constant difference.

## Example

```text
input:  [1, 2, 3, 4]
output: 3
```

## Approach

Extending a run by one adds as many new slices as the **current run length**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

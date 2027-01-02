# 3Sum With Multiplicity

**Difficulty:** Medium · **Source:** [LeetCode 923](https://leetcode.com/problems/3sum-with-multiplicity/)

## Problem

Count index triples that sum to `target`, modulo 1e9+7.

## Example

```text
input:  [1, 1, 2, 2, 3, 3, 4, 4, 5, 5], 8
output: 20
```

## Approach

Sweep the middle-to-last order: for each element, add the number of **earlier pairs** that complete it.

## Complexity

- Time: O(n^2)
- Space: O(n + values)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

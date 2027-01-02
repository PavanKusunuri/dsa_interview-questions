# Minimum Operations to Sort a Permutation

**Difficulty:** Medium · **Source:** [LeetCode 3942](https://leetcode.com/problems/minimum-operations-to-sort-a-permutation/)

## Problem

Fewest reversals and left rotations that sort a permutation.

## Example

```text
input:  [0, 2, 1]
output: 2
```

## Approach

Only **cyclically increasing or decreasing** arrays can be sorted; compare the two shapes of each.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Permutations II

**Difficulty:** Medium · **Source:** [LeetCode 47](https://leetcode.com/problems/permutations-ii/)

## Problem

All distinct orderings of numbers that may repeat.

## Example

```text
input:  [1, 1, 2]
output: [[1, 1, 2], [1, 2, 1], [2, 1, 1]]
```

## Approach

Backtrack over a **count of each value**, so equal values are never tried twice at one position.

## Complexity

- Time: O(n * n!)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

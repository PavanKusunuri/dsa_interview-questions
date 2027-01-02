# Combination Sum II

**Difficulty:** Medium · **Source:** [LeetCode 40](https://leetcode.com/problems/combination-sum-ii/)

## Problem

All distinct combinations summing to `target`, using each element at most once.

## Example

```text
input:  [10, 1, 2, 7, 6, 1, 5], 8
output: [[1, 1, 6], [1, 2, 5], [1, 7], [2, 6]]
```

## Approach

Sort, and at each depth **skip a value equal to its previous sibling** to avoid duplicate combinations.

## Complexity

- Time: O(2^n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

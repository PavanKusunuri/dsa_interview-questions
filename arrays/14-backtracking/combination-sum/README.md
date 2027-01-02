# Combination Sum

**Difficulty:** Medium · **Source:** [LeetCode 39](https://leetcode.com/problems/combination-sum/)

## Problem

All combinations of distinct candidates, reusable any number of times, that sum to `target`.

## Example

```text
input:  [2, 3, 6, 7], 7
output: [[2, 2, 3], [7]]
```

## Approach

Backtrack with a **start index** so each combination is built in one order only; sorting lets you stop early.

## Complexity

- Time: O(n^(target/min))
- Space: O(target/min)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

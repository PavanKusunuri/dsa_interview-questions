# Median of a Row Wise Sorted Matrix

**Difficulty:** Medium · **Source:** [LeetCode 2387](https://leetcode.com/problems/median-of-a-row-wise-sorted-matrix/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Every row of an `m x n` matrix (`mn` odd) is sorted. Return the median.

## Example

```text
input:  [[1, 1, 2], [2, 3, 3], [1, 3, 4]]
output: 2
```

## Approach

**Binary search the value**, counting entries not above it with a search in each row.

## Complexity

- Time: O(m log n log V)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

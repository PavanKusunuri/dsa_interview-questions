# High Five

**Difficulty:** Easy · **Source:** [LeetCode 1086](https://leetcode.com/problems/high-five/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Given `[id, score]` records, return each student's average of their top five scores (rounded down), ordered by id.

## Example

```text
input:  [[1, 91], [1, 92], [2, 93], [2, 97], [1, 60], [2, 77], [1, 65], [1, 87], [1, 100], [2, 100], [2, 76]]
output: [[1, 87], [2, 88]]
```

## Approach

Sort scores per student and **average the best five**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

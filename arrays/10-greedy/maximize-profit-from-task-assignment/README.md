# Maximize Profit from Task Assignment

**Difficulty:** Medium · **Source:** [LeetCode 3476](https://leetcode.com/problems/maximize-profit-from-task-assignment/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A worker can do a task only if the skill matches exactly; one extra worker can do any one task. Return the largest total profit.

## Example

```text
input:  [1, 2, 3, 4, 5], [[1, 100], [2, 400], [3, 100], [3, 400]]
output: 1000
```

## Approach

Give each worker the **best remaining task of their skill**, then the extra worker takes the best left over.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

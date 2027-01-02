# Maximize the Beauty of the Garden

**Difficulty:** Hard · **Source:** [LeetCode 1788](https://leetcode.com/problems/maximize-the-beauty-of-the-garden/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Remove flowers so the first and last remaining have equal beauty (at least two remain). Return the largest possible sum of beauties.

## Example

```text
input:  [1, 2, 3, 1, 2]
output: 8
```

## Approach

For each value keep the **first occurrence**; add only the positive flowers in between.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

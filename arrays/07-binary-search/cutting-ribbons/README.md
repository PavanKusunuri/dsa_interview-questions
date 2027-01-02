# Cutting Ribbons

**Difficulty:** Medium · **Source:** [LeetCode 1891](https://leetcode.com/problems/cutting-ribbons/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Cut ribbons to get `k` pieces of equal integer length. Return the longest length possible, or `0`.

## Example

```text
input:  [9, 7, 5], 3
output: 5
```

## Approach

**Binary search the length**; count the pieces each length yields.

## Complexity

- Time: O(n log M)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

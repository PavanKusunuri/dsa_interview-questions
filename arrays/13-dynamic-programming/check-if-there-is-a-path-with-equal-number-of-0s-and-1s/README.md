# Check if There is a Path With Equal Number of 0's And 1's

**Difficulty:** Medium · **Source:** [LeetCode 2510](https://leetcode.com/problems/check-if-there-is-a-path-with-equal-number-of-0s-and-1s/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Moving only right or down in a binary grid, is there a path with as many zeros as ones?

## Example

```text
input:  [[0, 1, 0, 0], [0, 1, 0, 0], [1, 0, 1, 0]]
output: true
```

## Approach

Path sums change by at most one between neighbouring paths, so **min ones and max ones** suffice.

## Complexity

- Time: O(mn)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

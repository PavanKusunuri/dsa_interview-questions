# Largest Plus Sign

**Difficulty:** Medium · **Source:** [LeetCode 764](https://leetcode.com/problems/largest-plus-sign/)

## Problem

Order of the largest plus sign of ones in a grid with some zeros.

## Example

```text
input:  5, [[4, 2]]
output: 2
```

## Approach

Each cell's order is the **minimum run of ones** in the four directions; sweep every row and column both ways.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

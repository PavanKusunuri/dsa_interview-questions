# Maximize the Profit as the Salesman

**Difficulty:** Medium · **Source:** [LeetCode 2830](https://leetcode.com/problems/maximize-the-profit-as-the-salesman/)

## Problem

Most gold from selling non-overlapping runs of houses.

## Example

```text
input:  5, [[0, 0, 1], [0, 2, 2], [1, 3, 2]]
output: 3
```

## Approach

DP over houses: **skip a house** or end an offer on it.

## Complexity

- Time: O(n + m)
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

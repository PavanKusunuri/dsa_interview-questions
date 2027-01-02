# Minimum Number of Lines to Cover Points

**Difficulty:** Medium · **Source:** [LeetCode 2152](https://leetcode.com/problems/minimum-number-of-lines-to-cover-points/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the fewest straight lines that cover all the points.

## Example

```text
input:  [[0, 1], [2, 3], [4, 5], [4, 3]]
output: 2
```

## Approach

**Bitmask DP**: cover the lowest uncovered point with a line through one other point.

## Complexity

- Time: O(2^n n^2)
- Space: O(2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

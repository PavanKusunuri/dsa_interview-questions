# Minimum Cost for Cutting Cake II

**Difficulty:** Hard · **Source:** [LeetCode 3219](https://leetcode.com/problems/minimum-cost-for-cutting-cake-ii/)

## Problem

Cheapest way to cut a large cake into unit squares.

## Example

```text
input:  3, 2, [1, 3], [5]
output: 13
```

## Approach

Sort both cut lists descending and **merge**, taking the costlier cut each time.

## Complexity

- Time: O(m log m + n log n)
- Space: O(m + n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

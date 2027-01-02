# Zero Array Transformation III

**Difficulty:** Medium · **Source:** [LeetCode 3362](https://leetcode.com/problems/zero-array-transformation-iii/)

## Problem

Most queries that can be removed while the array can still be zeroed.

## Example

```text
input:  [2, 0, 2], [[0, 2], [0, 2], [1, 1]]
output: 1
```

## Approach

Sweep indices; when coverage is short, **take the available query that reaches furthest right**.

## Complexity

- Time: O((n + q) log q)
- Space: O(q)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

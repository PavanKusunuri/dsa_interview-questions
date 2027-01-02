# Zero Array Transformation II

**Difficulty:** Medium · **Source:** [LeetCode 3356](https://leetcode.com/problems/zero-array-transformation-ii/)

## Problem

Fewest leading queries needed to zero the array.

## Example

```text
input:  [2, 0, 2], [[0, 2, 1], [0, 2, 1], [1, 1, 3]]
output: 2
```

## Approach

Walk the indices, **taking more queries only when the coverage falls short**.

## Complexity

- Time: O(n + q)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

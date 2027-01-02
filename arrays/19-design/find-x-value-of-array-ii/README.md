# Find X Value of Array II

**Difficulty:** Hard · **Source:** [LeetCode 3525](https://leetcode.com/problems/find-x-value-of-array-ii/)

## Problem

Count suffix removals leaving a given product remainder, with point updates.

## Example

```text
input:  [1, 2, 3, 4, 5], 3, [[2, 2, 0, 2], [3, 3, 3, 0], [0, 1, 0, 1]]
output: [2, 2, 2]
```

## Approach

A **segment tree** storing each segment's product and how many of its prefixes give each remainder.

## Complexity

- Time: O((n + qk) log n)
- Space: O(nk)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

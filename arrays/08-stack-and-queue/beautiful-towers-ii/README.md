# Beautiful Towers II

**Difficulty:** Medium · **Source:** [LeetCode 2866](https://leetcode.com/problems/beautiful-towers-ii/)

## Problem

Largest mountain-shaped total under per-position height limits, for large inputs.

## Example

```text
input:  [5, 3, 4, 1, 1]
output: 13
```

## Approach

A **monotonic stack** gives the best non-decreasing sum ending at each index, from both sides.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

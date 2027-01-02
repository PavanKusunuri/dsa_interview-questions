# Minimum Absolute Difference Between Elements With Constraint

**Difficulty:** Medium · **Source:** [LeetCode 2817](https://leetcode.com/problems/minimum-absolute-difference-between-elements-with-constraint/)

## Problem

Closest pair of values whose indices are at least `x` apart.

## Example

```text
input:  [4, 3, 2, 4], 2
output: 0
```

## Approach

Keep the **eligible earlier values ordered** and look at the neighbours of the current one.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

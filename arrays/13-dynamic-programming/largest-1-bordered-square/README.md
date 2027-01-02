# Largest 1-Bordered Square

**Difficulty:** Medium · **Source:** [LeetCode 1139](https://leetcode.com/problems/largest-1-bordered-square/)

## Problem

Area of the largest square whose border is all ones.

## Example

```text
input:  [[1, 1, 1], [1, 0, 1], [1, 1, 1]]
output: 9
```

## Approach

Precompute runs of ones **leftwards and upwards**; a square of side `s` needs runs of `s` on all four sides.

## Complexity

- Time: O(mn min(m, n))
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

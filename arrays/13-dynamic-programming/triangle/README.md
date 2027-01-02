# Triangle

**Difficulty:** Medium · **Source:** [LeetCode 120](https://leetcode.com/problems/triangle/)

## Problem

Minimum top-to-bottom path sum through a triangle, moving to an adjacent position.

## Example

```text
input:  [[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]]
output: 11
```

## Approach

Work **from the bottom up**: each value adds the smaller of its two children.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

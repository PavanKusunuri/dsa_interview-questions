# Length of the Longest Increasing Path

**Difficulty:** Hard · **Source:** [LeetCode 3288](https://leetcode.com/problems/length-of-the-longest-increasing-path/)

## Problem

Longest strictly increasing chain of points passing through a given point.

## Example

```text
input:  [[3, 1], [2, 2], [4, 1], [0, 0], [5, 3]], 1
output: 3
```

## Approach

Keep only points below-left or above-right of it, then a **strict LIS** after sorting by `x` up, `y` down.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Find the Minimum Area to Cover All Ones II

**Difficulty:** Hard · **Source:** [LeetCode 3197](https://leetcode.com/problems/find-the-minimum-area-to-cover-all-ones-ii/)

## Problem

Smallest total area of three non-overlapping rectangles covering all ones.

## Example

```text
input:  [[1, 0, 1], [1, 1, 1]]
output: 5
```

## Approach

Try **every way of cutting the grid into three parts**, on the grid and its transpose.

## Complexity

- Time: O((m + n)^2 mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

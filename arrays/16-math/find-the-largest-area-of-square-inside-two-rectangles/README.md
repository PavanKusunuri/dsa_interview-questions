# Find the Largest Area of Square Inside Two Rectangles

**Difficulty:** Medium · **Source:** [LeetCode 3047](https://leetcode.com/problems/find-the-largest-area-of-square-inside-two-rectangles/)

## Problem

Largest square inside the overlap of any two rectangles.

## Example

```text
input:  [[1, 1], [2, 2], [3, 1]], [[3, 3], [4, 4], [6, 6]]
output: 1
```

## Approach

Try **every pair** and take the shorter side of the overlap.

## Complexity

- Time: O(n^2)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

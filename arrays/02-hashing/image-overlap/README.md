# Image Overlap

**Difficulty:** Medium · **Source:** [LeetCode 835](https://leetcode.com/problems/image-overlap/)

## Problem

Most overlapping ones after sliding one binary image over another.

## Example

```text
input:  [[1, 1, 0], [0, 1, 0], [0, 1, 0]], [[0, 0, 0], [0, 1, 1], [0, 0, 1]]
output: 3
```

## Approach

For every pair of ones, record the **shift that would align them**; the most common shift wins.

## Complexity

- Time: O(a * b) for the numbers of ones
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

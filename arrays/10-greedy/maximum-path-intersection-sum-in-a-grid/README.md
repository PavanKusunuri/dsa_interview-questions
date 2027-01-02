# Maximum Path Intersection Sum in a Grid

**Difficulty:** Medium · **Source:** [LeetCode 3938](https://leetcode.com/problems/maximum-path-intersection-sum-in-a-grid/)

## Problem

Best total of the cells two crossing paths can share.

## Example

```text
input:  [[1, 2, 0, -3], [1, -2, 1, 0], [-4, 2, -1, 3], [3, -3, 3, -2], [-1, -5, 0, 1]]
output: 4
```

## Approach

Shared cells form **one straight segment**: any segment of two or more, or a single interior cell.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

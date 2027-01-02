# Longest Special Path

**Difficulty:** Hard · **Source:** [LeetCode 3425](https://leetcode.com/problems/longest-special-path/)

## Problem

Longest downward path with all distinct values, and its fewest nodes.

## Example

```text
input:  [[0, 1, 2], [1, 2, 3], [1, 3, 5], [1, 4, 4], [2, 5, 6]], [2, 1, 2, 1, 3, 1]
output: [6, 2]
```

## Approach

DFS keeping the path's prefix lengths and each value's **last depth**; the window starts below the latest repeat.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

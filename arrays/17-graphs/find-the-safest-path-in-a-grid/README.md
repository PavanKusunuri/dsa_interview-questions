# Find the Safest Path in a Grid

**Difficulty:** Medium · **Source:** [LeetCode 2812](https://leetcode.com/problems/find-the-safest-path-in-a-grid/)

## Problem

Path across the grid that stays as far from thieves as possible.

## Example

```text
input:  [[1, 0, 0], [0, 0, 0], [0, 0, 1]]
output: 0
```

## Approach

**Multi-source BFS** for distances, then a widest-path search with a max-heap.

## Complexity

- Time: O(n^2 log n)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Map of Highest Peak

**Difficulty:** Medium · **Source:** [LeetCode 1765](https://leetcode.com/problems/map-of-highest-peak/)

## Problem

Give land cells heights so water is 0, neighbours differ by at most 1, and the peak is highest.

## Example

```text
input:  [[0, 1], [0, 0]]
output: [[1, 0], [2, 1]]
```

## Approach

Each height is the **distance to the nearest water**: multi-source BFS.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

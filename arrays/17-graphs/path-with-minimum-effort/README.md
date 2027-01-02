# Path With Minimum Effort

**Difficulty:** Medium · **Source:** [LeetCode 1631](https://leetcode.com/problems/path-with-minimum-effort/)

## Problem

Path across the grid minimising the largest height step taken.

## Example

```text
input:  [[1, 2, 2], [3, 8, 2], [5, 3, 5]]
output: 2
```

## Approach

**Dijkstra** where a path's cost is its largest single step.

## Complexity

- Time: O(m n log mn)
- Space: O(m n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

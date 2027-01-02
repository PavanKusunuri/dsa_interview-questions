# Pacific Atlantic Water Flow

**Difficulty:** Medium · **Source:** [LeetCode 417](https://leetcode.com/problems/pacific-atlantic-water-flow/)

## Problem

Cells from which water can flow to both oceans.

## Example

```text
input:  [[1, 2, 2, 3, 5], [3, 2, 3, 4, 4], [2, 4, 5, 3, 1], [6, 7, 1, 4, 5], [5, 1, 1, 2, 4]]
output: [[0, 4], [1, 3], [1, 4], [2, 2], [3, 0], [3, 1], [4, 0]]
```

## Approach

Search **uphill from each ocean's border** and intersect the two sets of reached cells.

## Complexity

- Time: O(m n)
- Space: O(m n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

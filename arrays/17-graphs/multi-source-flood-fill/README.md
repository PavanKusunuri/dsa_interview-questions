# Multi Source Flood Fill

**Difficulty:** Medium · **Source:** [LeetCode 3905](https://leetcode.com/problems/multi-source-flood-fill/)

## Problem

Spread colours through a grid, larger colour winning ties.

## Example

```text
input:  3, 3, [[0, 0, 1], [2, 2, 2]]
output: [[1, 1, 2], [1, 2, 2], [2, 2, 2]]
```

## Approach

**Multi-source BFS** with the sources queued from largest colour to smallest.

## Complexity

- Time: O(s log s + nm)
- Space: O(nm)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

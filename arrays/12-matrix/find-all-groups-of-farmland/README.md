# Find All Groups of Farmland

**Difficulty:** Medium · **Source:** [LeetCode 1992](https://leetcode.com/problems/find-all-groups-of-farmland/)

## Problem

Corners of every rectangular block of farmland.

## Example

```text
input:  [[1, 0, 0], [0, 1, 1], [0, 1, 1]]
output: [[0, 0, 0, 0], [1, 1, 2, 2]]
```

## Approach

A block starts at a cell with **no farmland above or to the left**; extend down and right from it.

## Complexity

- Time: O(mn)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

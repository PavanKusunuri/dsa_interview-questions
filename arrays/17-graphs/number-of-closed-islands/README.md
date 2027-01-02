# Number of Closed Islands

**Difficulty:** Medium · **Source:** [LeetCode 1254](https://leetcode.com/problems/number-of-closed-islands/)

## Problem

Count groups of land (0) completely surrounded by water (1).

## Example

```text
input:  [[1, 1, 1, 1, 1, 1, 1, 0], [1, 0, 0, 0, 0, 1, 1, 0], [1, 0, 1, 0, 1, 1, 1, 0], [1, 0, 0, 0, 0, 1, 0, 1], [1, 1, 1, 1, 1, 1, 1, 0]]
output: 2
```

## Approach

Flood each island and reject it if it **touches the border**.

## Complexity

- Time: O(m n)
- Space: O(m n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

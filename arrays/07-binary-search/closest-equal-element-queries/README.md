# Closest Equal Element Queries

**Difficulty:** Medium · **Source:** [LeetCode 3488](https://leetcode.com/problems/closest-equal-element-queries/)

## Problem

Circular distance from each queried index to the nearest equal value.

## Example

```text
input:  [1, 3, 1, 4, 1, 3, 2], [0, 3, 5]
output: [2, -1, 3]
```

## Approach

Group positions by value; the nearest is a **neighbour in that list**, cyclically.

## Complexity

- Time: O(n + q log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

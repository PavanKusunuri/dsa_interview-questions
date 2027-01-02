# Shortest Distance to Target Color

**Difficulty:** Medium · **Source:** [LeetCode 1182](https://leetcode.com/problems/shortest-distance-to-target-color/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

For each query `[index, colour]`, return the distance to the nearest element of that colour, or `-1`.

## Example

```text
input:  [1, 1, 2, 1, 3, 2, 2, 3, 3], [[1, 3], [2, 2], [6, 1]]
output: [3, 0, 3]
```

## Approach

Keep the **sorted positions of each colour** and binary search.

## Complexity

- Time: O(n + q log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

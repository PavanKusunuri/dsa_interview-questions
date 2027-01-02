# Minimum Number of Arrows to Burst Balloons

**Difficulty:** Medium · **Source:** [LeetCode 452](https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/)

## Problem

Fewest vertical arrows that burst every balloon interval.

## Example

```text
input:  [[10, 16], [2, 8], [1, 6], [7, 12]]
output: 2
```

## Approach

Sort by end and shoot at **the earliest end** not yet covered.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

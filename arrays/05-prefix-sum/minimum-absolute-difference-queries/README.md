# Minimum Absolute Difference Queries

**Difficulty:** Medium · **Source:** [LeetCode 1906](https://leetcode.com/problems/minimum-absolute-difference-queries/)

## Problem

Smallest difference between distinct values in each queried range.

## Example

```text
input:  [1, 3, 4, 8], [[0, 1], [1, 2], [2, 3], [0, 3]]
output: [2, 1, 4, 1]
```

## Approach

Values are at most 100: **prefix counts per value** list which are present in a range.

## Complexity

- Time: O(100 (n + q))
- Space: O(100 n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

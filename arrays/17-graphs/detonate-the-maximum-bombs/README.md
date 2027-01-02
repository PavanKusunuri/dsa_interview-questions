# Detonate the Maximum Bombs

**Difficulty:** Medium · **Source:** [LeetCode 2101](https://leetcode.com/problems/detonate-the-maximum-bombs/)

## Problem

Most bombs set off by detonating a single one.

## Example

```text
input:  [[2, 1, 3], [6, 1, 4]]
output: 2
```

## Approach

Draw a **directed edge** to every bomb in range and search from each start.

## Complexity

- Time: O(n^3)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

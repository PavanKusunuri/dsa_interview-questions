# Max Points on a Line

**Difficulty:** Hard · **Source:** [LeetCode 149](https://leetcode.com/problems/max-points-on-a-line/)

## Problem

Largest number of points on one straight line.

## Example

```text
input:  [[1, 1], [2, 2], [3, 3]]
output: 3
```

## Approach

Fix each point and count the others by **reduced direction vector**.

## Complexity

- Time: O(n^2 log C)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Detect Cycles in 2D Grid

**Difficulty:** Medium · **Source:** [LeetCode 1559](https://leetcode.com/problems/detect-cycles-in-2d-grid/)

## Problem

Is there a loop of equal letters in the grid?

## Example

```text
input:  [["a", "a", "a", "a"], ["a", "b", "b", "a"], ["a", "b", "b", "a"], ["a", "a", "a", "a"]]
output: true
```

## Approach

**Union-find:** joining two cells that are already connected closes a cycle.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

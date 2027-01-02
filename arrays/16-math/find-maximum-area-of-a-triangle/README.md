# Find Maximum Area of a Triangle

**Difficulty:** Medium · **Source:** [LeetCode 3588](https://leetcode.com/problems/find-maximum-area-of-a-triangle/)

## Problem

Twice the largest triangle area with one side parallel to an axis.

## Example

```text
input:  [[1, 1], [1, 2], [3, 2], [3, 3]]
output: 2
```

## Approach

For each column take its **widest vertical side** and the farthest other point; repeat with axes swapped.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

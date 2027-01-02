# Cyclically Shift Rows and Columns

**Difficulty:** Easy · **Source:** [LeetCode 4052](https://leetcode.com/problems/cyclically-shift-rows-and-columns/)

## Problem

Cyclically shift every row left, then every column up.

## Example

```text
input:  2, [[1, 2], [3, 4]], [1, 0], [0, 1]
output: [[2, 4], [3, 1]]
```

## Approach

**Apply the two rotations** one after the other.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

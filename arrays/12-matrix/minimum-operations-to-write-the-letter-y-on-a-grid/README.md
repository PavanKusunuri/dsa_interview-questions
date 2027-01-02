# Minimum Operations to Write the Letter Y on a Grid

**Difficulty:** Medium · **Source:** [LeetCode 3071](https://leetcode.com/problems/minimum-operations-to-write-the-letter-y-on-a-grid/)

## Problem

Fewest cell changes to draw a letter Y.

## Example

```text
input:  [[1, 2, 2], [1, 1, 0], [0, 1, 0]]
output: 3
```

## Approach

Count values **inside and outside the Y**, then try every pair of different colours.

## Complexity

- Time: O(n^2)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

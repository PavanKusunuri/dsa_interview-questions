# Spiral Matrix II

**Difficulty:** Medium · **Source:** [LeetCode 59](https://leetcode.com/problems/spiral-matrix-ii/)

## Problem

Build an `n x n` matrix filled `1..n^2` in spiral order.

## Example

```text
input:  3
output: [[1, 2, 3], [8, 9, 4], [7, 6, 5]]
```

## Approach

Walk with a direction vector, **turning right** when the next cell is outside or already filled.

## Complexity

- Time: O(n^2)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

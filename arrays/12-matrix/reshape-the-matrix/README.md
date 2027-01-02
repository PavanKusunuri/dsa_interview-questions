# Reshape the Matrix

**Difficulty:** Easy · **Source:** [LeetCode 566](https://leetcode.com/problems/reshape-the-matrix/)

## Problem

Reshape a matrix to `r x c`, or return it unchanged if the sizes differ.

## Example

```text
input:  [[1, 2], [3, 4]], 1, 4
output: [[1, 2, 3, 4]]
```

## Approach

**Flatten** in row order and cut into rows of `c`.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

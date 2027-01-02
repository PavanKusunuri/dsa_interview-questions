# Image Smoother

**Difficulty:** Easy · **Source:** [LeetCode 661](https://leetcode.com/problems/image-smoother/)

## Problem

Replace each cell by the floored average of its 3x3 neighbourhood.

## Example

```text
input:  [[1, 1, 1], [1, 0, 1], [1, 1, 1]]
output: [[0, 0, 0], [0, 0, 0], [0, 0, 0]]
```

## Approach

Average the neighbours that **lie inside the grid**, writing into a new matrix.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

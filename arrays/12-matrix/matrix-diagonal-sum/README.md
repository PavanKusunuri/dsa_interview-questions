# Matrix Diagonal Sum

**Difficulty:** Easy · **Source:** [LeetCode 1572](https://leetcode.com/problems/matrix-diagonal-sum/)

## Problem

Sum both diagonals of a square matrix, counting the centre once.

## Example

```text
input:  [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
output: 25
```

## Approach

Row `i` contributes columns **`i` and `n - 1 - i`**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

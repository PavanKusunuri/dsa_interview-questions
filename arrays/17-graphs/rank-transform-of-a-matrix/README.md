# Rank Transform of a Matrix

**Difficulty:** Hard · **Source:** [LeetCode 1632](https://leetcode.com/problems/rank-transform-of-a-matrix/)

## Problem

Rank every cell so that order is preserved within each row and column, as low as possible.

## Example

```text
input:  [[1, 2], [3, 4]]
output: [[1, 2], [2, 3]]
```

## Approach

Process values from smallest up. Equal values sharing rows or columns are **grouped with union-find** and take one more than the largest rank in their lines.

## Complexity

- Time: O(mn log(mn))
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

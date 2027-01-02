# The K Weakest Rows in a Matrix

**Difficulty:** Easy · **Source:** [LeetCode 1337](https://leetcode.com/problems/the-k-weakest-rows-in-a-matrix/)

## Problem

The `k` rows with the fewest soldiers, ties by row index.

## Example

```text
input:  [[1, 1, 0, 0, 0], [1, 1, 1, 1, 0], [1, 0, 0, 0, 0], [1, 1, 0, 0, 0], [1, 1, 1, 1, 1]], 3
output: [2, 0, 3]
```

## Approach

**Sort row indices** by soldier count; the sort keeps index order on ties.

## Complexity

- Time: O(mn + m log m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

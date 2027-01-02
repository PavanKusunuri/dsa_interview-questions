# Minimum Cost to Make at Least One Valid Path in a Grid

**Difficulty:** Hard · **Source:** [LeetCode 1368](https://leetcode.com/problems/minimum-cost-to-make-at-least-one-valid-path-in-a-grid/)

## Problem

Fewest sign changes so that following the arrows reaches the bottom-right cell.

## Example

```text
input:  [[1, 1, 1, 1], [2, 2, 2, 2], [1, 1, 1, 1], [2, 2, 2, 2]]
output: 3
```

## Approach

**0-1 BFS**: following a cell's arrow costs 0, any other direction costs 1.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

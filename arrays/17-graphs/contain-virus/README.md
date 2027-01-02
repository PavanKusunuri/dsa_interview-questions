# Contain Virus

**Difficulty:** Hard · **Source:** [LeetCode 749](https://leetcode.com/problems/contain-virus/)

## Problem

Each day wall off the region threatening the most cells, then let the rest spread. Count the walls.

## Example

```text
input:  [[0, 1, 0, 0, 0, 0, 0, 1], [0, 1, 0, 0, 0, 0, 0, 1], [0, 0, 0, 0, 0, 0, 0, 1], [0, 0, 0, 0, 0, 0, 0, 0]]
output: 10
```

## Approach

**Simulate:** find every region with its threatened cells and wall count, seal the worst one, and grow the others.

## Complexity

- Time: O((mn)^2)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

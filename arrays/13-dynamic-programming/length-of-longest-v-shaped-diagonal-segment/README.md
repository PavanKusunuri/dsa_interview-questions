# Length of Longest V-Shaped Diagonal Segment

**Difficulty:** Hard · **Source:** [LeetCode 3459](https://leetcode.com/problems/length-of-longest-v-shaped-diagonal-segment/)

## Problem

Longest diagonal path 1, 2, 0, 2, 0... with at most one clockwise turn.

## Example

```text
input:  [[2, 2, 1, 2, 2], [2, 0, 2, 2, 0], [2, 0, 1, 1, 0], [1, 0, 2, 2, 2], [2, 0, 0, 2, 2]]
output: 5
```

## Approach

Memoised DFS on **(cell, direction, turned, expected value)**.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

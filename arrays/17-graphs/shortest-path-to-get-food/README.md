# Shortest Path to Get Food

**Difficulty:** Medium · **Source:** [LeetCode 1730](https://leetcode.com/problems/shortest-path-to-get-food/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the fewest steps from `*` to any food cell `#`, moving through `O` but not `X`; `-1` if impossible.

## Example

```text
input:  [["X", "X", "X", "X", "X", "X"], ["X", "*", "O", "O", "O", "X"], ["X", "O", "O", "#", "O", "X"], ["X", "X", "X", "X", "X", "X"]]
output: 3
```

## Approach

**BFS** from the start.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

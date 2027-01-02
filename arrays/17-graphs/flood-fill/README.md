# Flood Fill

**Difficulty:** Easy · **Source:** [LeetCode 733](https://leetcode.com/problems/flood-fill/)

## Problem

Recolour the connected region of same-coloured pixels containing the start.

## Example

```text
input:  [[1, 1, 1], [1, 1, 0], [1, 0, 1]], 1, 1, 2
output: [[2, 2, 2], [2, 2, 0], [2, 0, 1]]
```

## Approach

**DFS** from the start, stopping immediately if the colour is already the new one.

## Complexity

- Time: O(m n)
- Space: O(m n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

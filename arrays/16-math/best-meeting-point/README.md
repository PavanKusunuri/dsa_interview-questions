# Best Meeting Point

**Difficulty:** Hard · **Source:** [LeetCode 296](https://leetcode.com/problems/best-meeting-point/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Given a grid with people marked `1`, return the minimum total Manhattan distance to a single meeting cell.

## Example

```text
input:  [[1, 0, 0, 0, 1], [0, 0, 0, 0, 0], [0, 0, 1, 0, 0]]
output: 6
```

## Approach

Rows and columns are independent, and the **median** minimises each.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

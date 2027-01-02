# Put Boxes Into the Warehouse I

**Difficulty:** Medium · **Source:** [LeetCode 1564](https://leetcode.com/problems/put-boxes-into-the-warehouse-i/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Boxes may be reordered, then pushed in from the left; a box cannot pass a room lower than itself. Return how many fit.

## Example

```text
input:  [4, 3, 4, 1], [5, 3, 3, 4, 1]
output: 3
```

## Approach

A room's usable height is the **minimum so far**; fill rooms from the far end with the smallest boxes.

## Complexity

- Time: O(n log n + m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

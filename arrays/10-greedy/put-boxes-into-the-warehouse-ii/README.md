# Put Boxes Into the Warehouse II

**Difficulty:** Medium · **Source:** [LeetCode 1580](https://leetcode.com/problems/put-boxes-into-the-warehouse-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Boxes may be reordered and pushed in from either end; return how many fit.

## Example

```text
input:  [1, 2, 2, 3, 4], [3, 4, 1, 2]
output: 4
```

## Approach

A room's usable height is the **better of the two directions**; match smallest boxes to smallest rooms.

## Complexity

- Time: O(n log n + m log m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Count Positions on Street With Required Brightness

**Difficulty:** Medium · **Source:** [LeetCode 2237](https://leetcode.com/problems/count-positions-on-street-with-required-brightness/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Lamps `[position, range]` light positions of a street of length `n`. Count positions with at least the required brightness.

## Example

```text
input:  5, [[0, 1], [2, 1], [3, 2]], [0, 2, 1, 4, 1]
output: 4
```

## Approach

A **difference array** of brightness.

## Complexity

- Time: O(n + l)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Brightest Position on Street

**Difficulty:** Medium · **Source:** [LeetCode 2021](https://leetcode.com/problems/brightest-position-on-street/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A lamp `[position, range]` lights `[position - range, position + range]`. Return the smallest position with the most light.

## Example

```text
input:  [[-3, 2], [1, 2], [3, 3]]
output: -1
```

## Approach

**Sweep** the start and end events in order.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

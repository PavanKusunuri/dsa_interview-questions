# Array Transformation

**Difficulty:** Easy · **Source:** [LeetCode 1243](https://leetcode.com/problems/array-transformation/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Each day, every interior element lower than both neighbours rises by 1 and every one higher than both falls by 1. Return the array once it stops changing.

## Example

```text
input:  [6, 2, 3, 4]
output: [6, 3, 3, 4]
```

## Approach

**Simulate** from a copy of the previous day until nothing moves.

## Complexity

- Time: O(n * V)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

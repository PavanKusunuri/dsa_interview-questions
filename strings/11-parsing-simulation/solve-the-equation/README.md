# Solve the Equation

**Difficulty:** Medium · **Source:** [LeetCode 640](https://leetcode.com/problems/solve-the-equation/)

## Problem

Solve a linear equation in `x`, returning `x=#value`, `No solution` or `Infinite solutions`.

## Example

```text
input:  "x+5-3+x=6+x-2"
output: "x=2"
```

## Approach

Reduce each side to `coefficient * x + constant` by parsing signed terms, then move everything to one side.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Line Reflection

**Difficulty:** Medium · **Source:** [LeetCode 356](https://leetcode.com/problems/line-reflection/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Is there a vertical line that reflects the set of points onto itself?

## Example

```text
input:  [[1, 1], [-1, 1]]
output: true
```

## Approach

The line must be midway between the smallest and largest `x`; check **every point's mirror** exists.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

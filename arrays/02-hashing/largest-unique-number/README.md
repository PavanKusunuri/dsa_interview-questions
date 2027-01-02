# Largest Unique Number

**Difficulty:** Easy · **Source:** [LeetCode 1133](https://leetcode.com/problems/largest-unique-number/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the largest value that appears exactly once, or `-1`.

## Example

```text
input:  [5, 7, 3, 9, 4, 9, 8, 3, 1]
output: 8
```

## Approach

**Count, then take the maximum** of the singletons.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

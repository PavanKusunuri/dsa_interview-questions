# Longest Turbulent Subarray

**Difficulty:** Medium · **Source:** [LeetCode 978](https://leetcode.com/problems/longest-turbulent-subarray/)

## Problem

Longest subarray whose comparisons alternate between rising and falling.

## Example

```text
input:  [9, 4, 2, 10, 7, 8, 8, 1, 9]
output: 5
```

## Approach

Keep the best run ending on a **rise** and on a **fall**; each step extends the opposite one.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

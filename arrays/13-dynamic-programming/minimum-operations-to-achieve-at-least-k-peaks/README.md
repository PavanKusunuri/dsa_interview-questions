# Minimum Operations to Achieve At Least K Peaks

**Difficulty:** Hard · **Source:** [LeetCode 3892](https://leetcode.com/problems/minimum-operations-to-achieve-at-least-k-peaks/)

## Problem

Fewest increments so a circular array has at least `k` peaks.

## Example

```text
input:  [2, 1, 2], 1
output: 1
```

## Approach

Choose `k` **non-adjacent positions**; solve the circle as two lines by fixing whether the first is used.

## Complexity

- Time: O(nk)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

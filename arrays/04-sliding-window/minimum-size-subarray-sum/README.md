# Minimum Size Subarray Sum

**Difficulty:** Medium · **Source:** [LeetCode 209](https://leetcode.com/problems/minimum-size-subarray-sum/)

## Problem

Shortest subarray of positive numbers with sum at least `target`.

## Example

```text
input:  7, [2, 3, 1, 2, 4, 3]
output: 2
```

## Approach

Grow the window on the right and **shrink while the sum is still enough**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

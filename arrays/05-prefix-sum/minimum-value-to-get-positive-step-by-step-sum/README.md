# Minimum Value to Get Positive Step by Step Sum

**Difficulty:** Easy · **Source:** [LeetCode 1413](https://leetcode.com/problems/minimum-value-to-get-positive-step-by-step-sum/)

## Problem

Smallest positive start so the running total never drops below 1.

## Example

```text
input:  [-3, 2, -3, 4, 2]
output: 5
```

## Approach

It is **one minus the lowest prefix sum**, and at least 1.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

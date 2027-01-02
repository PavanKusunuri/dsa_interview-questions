# Longest Well-Performing Interval

**Difficulty:** Medium · **Source:** [LeetCode 1124](https://leetcode.com/problems/longest-well-performing-interval/)

## Problem

Longest stretch with more tiring days (over 8 hours) than others.

## Example

```text
input:  [9, 9, 6, 0, 6, 6, 9]
output: 3
```

## Approach

Score each day +1 or -1. If the prefix is positive take it all; otherwise jump back to the **first time the prefix was one lower**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

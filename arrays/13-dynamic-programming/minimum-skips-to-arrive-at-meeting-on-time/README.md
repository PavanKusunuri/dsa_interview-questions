# Minimum Skips to Arrive at Meeting On Time

**Difficulty:** Hard · **Source:** [LeetCode 1883](https://leetcode.com/problems/minimum-skips-to-arrive-at-meeting-on-time/)

## Problem

Fewest rests to skip so you arrive on time.

## Example

```text
input:  [1, 3, 2], 4, 2
output: 1
```

## Approach

DP on skips used, measuring time in **distance units** so all arithmetic stays in integers.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

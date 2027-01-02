# Minimum Time to Finish the Race

**Difficulty:** Hard · **Source:** [LeetCode 2188](https://leetcode.com/problems/minimum-time-to-finish-the-race/)

## Problem

Fastest race when tires slow down each lap and changing costs time.

## Example

```text
input:  [[2, 3], [3, 4]], 5, 4
output: 21
```

## Approach

A tire is only worth keeping a few laps. Find the **best stint of each length**, then DP over laps.

## Complexity

- Time: O(t * log + n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

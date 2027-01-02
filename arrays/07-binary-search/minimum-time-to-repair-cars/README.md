# Minimum Time to Repair Cars

**Difficulty:** Medium · **Source:** [LeetCode 2594](https://leetcode.com/problems/minimum-time-to-repair-cars/)

## Problem

Least time for mechanics working in parallel to repair all cars.

## Example

```text
input:  [4, 2, 3, 1], 10
output: 16
```

## Approach

**Binary search the time**: a mechanic of rank `r` fixes `floor(sqrt(t / r))` cars.

## Complexity

- Time: O(n log(max time))
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

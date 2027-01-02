# Minimum Time to Complete Trips

**Difficulty:** Medium · **Source:** [LeetCode 2187](https://leetcode.com/problems/minimum-time-to-complete-trips/)

## Problem

Shortest time in which buses complete the required trips in total.

## Example

```text
input:  [1, 2, 3], 5
output: 3
```

## Approach

**Binary search the time**; each bus completes `t // time` trips.

## Complexity

- Time: O(n log(range))
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

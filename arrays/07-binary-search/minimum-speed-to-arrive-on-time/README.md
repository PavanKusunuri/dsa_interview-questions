# Minimum Speed to Arrive on Time

**Difficulty:** Medium · **Source:** [LeetCode 1870](https://leetcode.com/problems/minimum-speed-to-arrive-on-time/)

## Problem

Slowest train speed that still arrives on time.

## Example

```text
input:  [1, 3, 2], 6
output: 1
```

## Approach

**Binary search the speed**; every ride but the last rounds up to a whole hour.

## Complexity

- Time: O(n log max)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

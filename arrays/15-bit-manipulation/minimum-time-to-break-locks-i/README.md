# Minimum Time to Break Locks I

**Difficulty:** Medium · **Source:** [LeetCode 3376](https://leetcode.com/problems/minimum-time-to-break-locks-i/)

## Problem

Fewest minutes to break all locks with a sword that speeds up each time.

## Example

```text
input:  [3, 4, 1], 1
output: 4
```

## Approach

**Bitmask DP**: the sword's speed depends only on how many locks are already broken.

## Complexity

- Time: O(n 2^n)
- Space: O(2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

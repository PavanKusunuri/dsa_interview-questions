# Climbing Stairs II

**Difficulty:** Medium · **Source:** [LeetCode 3693](https://leetcode.com/problems/climbing-stairs-ii/)

## Problem

Cheapest climb with jumps of 1, 2 or 3 steps.

## Example

```text
input:  4, [1, 2, 3, 4]
output: 13
```

## Approach

Keep the **last three costs**; a jump of `d` adds `d^2`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

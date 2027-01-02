# Find the Highest Altitude

**Difficulty:** Easy · **Source:** [LeetCode 1732](https://leetcode.com/problems/find-the-highest-altitude/)

## Problem

Starting at altitude 0, each entry is a height change. Find the highest point.

## Example

```text
input:  [-5, 1, 5, 0, -7]
output: 1
```

## Approach

Take the **maximum prefix sum**, including zero.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

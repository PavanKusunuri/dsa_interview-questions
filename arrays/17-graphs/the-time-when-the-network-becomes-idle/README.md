# The Time When the Network Becomes Idle

**Difficulty:** Medium · **Source:** [LeetCode 2039](https://leetcode.com/problems/the-time-when-the-network-becomes-idle/)

## Problem

When does a network stop carrying messages and resends?

## Example

```text
input:  [[0, 1], [1, 2]], [0, 2, 1]
output: 8
```

## Approach

BFS gives each server's round trip `2d`. Its **last resend** is the latest multiple of patience before the reply arrives.

## Complexity

- Time: O(n + e)
- Space: O(n + e)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

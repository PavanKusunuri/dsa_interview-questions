# Shortest Distance to a Character

**Difficulty:** Easy · **Source:** [LeetCode 821](https://leetcode.com/problems/shortest-distance-to-a-character/)

## Problem

For every index of `s`, return the distance to the nearest occurrence of `c`.

## Example

```text
input:  "loveleetcode", "e"
output: [3, 2, 1, 0, 1, 0, 0, 1, 2, 2, 1, 0]
```

## Approach

Two sweeps: left to right tracking the last `c` seen, then right to left taking the minimum.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

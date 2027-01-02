# Furthest Building You Can Reach

**Difficulty:** Medium · **Source:** [LeetCode 1642](https://leetcode.com/problems/furthest-building-you-can-reach/)

## Problem

Farthest building reachable with a supply of bricks and some ladders.

## Example

```text
input:  [4, 2, 7, 6, 9, 14, 12], 5, 1
output: 4
```

## Approach

Give ladders to the largest climbs: keep them in a **min-heap**, and pay the smallest with bricks when it overflows.

## Complexity

- Time: O(n log L)
- Space: O(L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

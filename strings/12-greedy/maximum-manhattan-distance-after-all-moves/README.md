# Furthest Point with Wildcard Moves

**Difficulty:** Medium · **Source:** [LeetCode 3968](https://leetcode.com/problems/maximum-manhattan-distance-after-all-moves/)

## Problem

Moves are `U`, `D`, `L`, `R` or `_`, which you may turn into any of the four. Maximise the final Manhattan distance from the start.

## Example

```text
input:  "L_D_"
output: 4
```

## Approach

Each wildcard can always be pointed **away** from the origin, adding 1. The fixed moves contribute `|R - L| + |U - D|`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

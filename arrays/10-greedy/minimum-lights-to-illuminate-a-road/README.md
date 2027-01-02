# Minimum Lights to Illuminate a Road

**Difficulty:** Medium · **Source:** [LeetCode 3964](https://leetcode.com/problems/minimum-lights-to-illuminate-a-road/)

## Problem

Fewest small bulbs needed to light the whole road.

## Example

```text
input:  [0, 0, 0, 0]
output: 2
```

## Approach

Mark what is lit, then **cover the first dark position** with a bulb one to its right.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

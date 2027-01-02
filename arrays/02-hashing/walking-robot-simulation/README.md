# Walking Robot Simulation

**Difficulty:** Medium · **Source:** [LeetCode 874](https://leetcode.com/problems/walking-robot-simulation/)

## Problem

Farthest squared distance reached by a robot avoiding obstacles.

## Example

```text
input:  [4, -1, 3], []
output: 25
```

## Approach

**Simulate one step at a time**, looking obstacles up in a set.

## Complexity

- Time: O(commands + obstacles)
- Space: O(obstacles)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

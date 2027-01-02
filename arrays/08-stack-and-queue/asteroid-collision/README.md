# Asteroid Collision

**Difficulty:** Medium · **Source:** [LeetCode 735](https://leetcode.com/problems/asteroid-collision/)

## Problem

Asteroids move left or right by sign; on collision the smaller explodes, equal ones both. What remains?

## Example

```text
input:  [5, 10, -5]
output: [5, 10]
```

## Approach

A stack of survivors: a left-mover **destroys smaller right-movers** on top before settling.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

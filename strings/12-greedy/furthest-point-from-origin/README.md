# Furthest Point from the Origin

**Difficulty:** Easy · **Source:** [LeetCode 2833](https://leetcode.com/problems/furthest-point-from-origin/)

## Problem

Each `_` may be `L` or `R`. Find the largest distance from the start.

## Example

```text
input:  "L_RL__R"
output: 3
```

## Approach

Send every wildcard in the direction already ahead.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Minimum Cost to Move Chips to The Same Position

**Difficulty:** Easy · **Source:** [LeetCode 1217](https://leetcode.com/problems/minimum-cost-to-move-chips-to-the-same-position/)

## Problem

Moving a chip two places is free, one place costs 1. Cheapest way to stack all chips?

## Example

```text
input:  [1, 2, 3]
output: 1
```

## Approach

Only **parity** matters: move the smaller parity group.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

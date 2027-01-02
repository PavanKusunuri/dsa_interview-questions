# Minimum Operations to Convert Number

**Difficulty:** Medium · **Source:** [LeetCode 2059](https://leetcode.com/problems/minimum-operations-to-convert-number/)

## Problem

Fewest add, subtract or XOR operations to turn start into goal.

## Example

```text
input:  [2, 4, 12], 2, 12
output: 2
```

## Approach

**BFS over values 0 to 1000**; anything outside can only be a final step.

## Complexity

- Time: O(1000 n)
- Space: O(1000)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

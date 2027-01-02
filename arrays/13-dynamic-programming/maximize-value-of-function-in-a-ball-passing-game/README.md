# Maximize Value of Function in a Ball Passing Game

**Difficulty:** Hard · **Source:** [LeetCode 2836](https://leetcode.com/problems/maximize-value-of-function-in-a-ball-passing-game/)

## Problem

Best sum of player indices over `k` passes from a chosen start.

## Example

```text
input:  [2, 0, 1], 4
output: 6
```

## Approach

**Binary lifting**: combine jumps of length `2^b` matching the bits of `k`.

## Complexity

- Time: O(n log k)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

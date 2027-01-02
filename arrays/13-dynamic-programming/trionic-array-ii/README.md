# Trionic Array II

**Difficulty:** Hard · **Source:** [LeetCode 3640](https://leetcode.com/problems/trionic-array-ii/)

## Problem

Largest sum of a subarray that goes up, down, then up.

## Example

```text
input:  [0, -2, -1, -3, 0, 2, -1]
output: -4
```

## Approach

DP with **one state per phase** ending at each index.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

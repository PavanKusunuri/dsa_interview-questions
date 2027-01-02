# Minimum Number of Flips to Convert Binary Matrix to Zero Matrix

**Difficulty:** Hard · **Source:** [LeetCode 1284](https://leetcode.com/problems/minimum-number-of-flips-to-convert-binary-matrix-to-zero-matrix/)

## Problem

Fewest cell presses (each flips a plus shape) to clear a small binary matrix.

## Example

```text
input:  [[0, 0], [0, 1]]
output: 3
```

## Approach

Encode the matrix as a bitmask and **BFS over all 2^(mn) states**.

## Complexity

- Time: O(mn 2^(mn))
- Space: O(2^(mn))

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Dice Roll Simulation

**Difficulty:** Hard · **Source:** [LeetCode 1223](https://leetcode.com/problems/dice-roll-simulation/)

## Problem

Count die sequences of length `n` where face `i` repeats at most `rollMax[i]` times in a row.

## Example

```text
input:  2, [1, 1, 2, 2, 2, 3]
output: 34
```

## Approach

Track sequences by **last face**; new runs of a face come from sequences ending in another face.

## Complexity

- Time: O(6 n * 15)
- Space: O(6 n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

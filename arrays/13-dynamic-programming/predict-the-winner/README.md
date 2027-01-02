# Predict the Winner

**Difficulty:** Medium · **Source:** [LeetCode 486](https://leetcode.com/problems/predict-the-winner/)

## Problem

Players take from either end; can the first player end at least level?

## Example

```text
input:  [1, 5, 2]
output: false
```

## Approach

Interval DP on the **best score difference** the player to move can force.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

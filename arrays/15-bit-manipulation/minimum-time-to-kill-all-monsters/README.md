# Minimum Time to Kill All Monsters

**Difficulty:** Hard · **Source:** [LeetCode 2403](https://leetcode.com/problems/minimum-time-to-kill-all-monsters/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Mana starts at 0 and gains `g` per day (`g` starts at 1). Defeating a monster spends all mana, needs `mana >= power[i]`, and raises `g` by 1. Return the fewest days to defeat all.

## Example

```text
input:  [3, 1, 4]
output: 4
```

## Approach

**Bitmask DP**: the number already defeated fixes the gain.

## Complexity

- Time: O(2^n n)
- Space: O(2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

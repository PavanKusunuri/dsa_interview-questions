# Game of Nim

**Difficulty:** Medium · **Source:** [LeetCode 1908](https://leetcode.com/problems/game-of-nim/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Players alternately take any positive number of stones from one pile. Does the first player win with best play?

## Example

```text
input:  [1]
output: true
```

## Approach

Nim's theorem: the first player wins iff the **XOR of the piles** is non-zero.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

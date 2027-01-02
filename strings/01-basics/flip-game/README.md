# Flip Game

**Difficulty:** Easy · **Source:** [LeetCode 293](https://leetcode.com/problems/flip-game/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A move turns one adjacent `++` into `--`. Return every possible next state.

## Example

```text
input:  "++++"
output: ["--++", "+--+", "++--"]
```

## Approach

Check each adjacent pair.

## Complexity

- Time: O(n^2)
- Space: O(n^2) for the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

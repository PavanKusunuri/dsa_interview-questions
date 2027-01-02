# Number of Spaces Cleaning Robot Cleaned

**Difficulty:** Medium · **Source:** [LeetCode 2061](https://leetcode.com/problems/number-of-spaces-cleaning-robot-cleaned/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A robot starts top-left facing right, cleaning as it goes; at a wall or object it turns clockwise. Return how many spaces it ever cleans.

## Example

```text
input:  [[0, 0, 0], [1, 1, 0], [0, 0, 0]]
output: 7
```

## Approach

**Simulate** until a (cell, direction) state repeats.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

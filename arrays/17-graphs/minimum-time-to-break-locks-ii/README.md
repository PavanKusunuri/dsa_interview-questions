# Minimum Time to Break Locks II

**Difficulty:** Hard · **Source:** [LeetCode 3385](https://leetcode.com/problems/minimum-time-to-break-locks-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A sword gains `x` energy per minute, starting at `x = 1`; breaking lock `i` needs `strength[i]`, resets the energy and raises `x` by 1. Return the fewest minutes to break every lock.

## Example

```text
input:  [3, 4, 1]
output: 4
```

## Approach

Breaking lock `i` in position `k` costs `ceil(strength[i] / k)`: an **assignment problem** (Hungarian algorithm).

## Complexity

- Time: O(n^3)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Maximum Students on a Single Bench

**Difficulty:** Easy · **Source:** [LeetCode 3450](https://leetcode.com/problems/maximum-students-on-a-single-bench/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Given `[student, bench]` records, return the most distinct students on any one bench (0 if none).

## Example

```text
input:  [[1, 2], [2, 2], [3, 3], [1, 3], [2, 3]]
output: 3
```

## Approach

Collect a **set of students per bench**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

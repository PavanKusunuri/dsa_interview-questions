# Meeting Scheduler

**Difficulty:** Medium · **Source:** [LeetCode 1229](https://leetcode.com/problems/meeting-scheduler/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Given two people's free slots, return the earliest meeting `[start, start + duration]` that fits both, or `[]`.

## Example

```text
input:  [[10, 50], [60, 120], [140, 210]], [[0, 15], [60, 70]], 8
output: [60, 68]
```

## Approach

Sort both and advance whichever slot **ends first**.

## Complexity

- Time: O(n log n + m log m)
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

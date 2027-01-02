# Meeting Rooms

**Difficulty:** Easy · **Source:** [LeetCode 252](https://leetcode.com/problems/meeting-rooms/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Given meeting intervals `[start, end]`, can one person attend all of them?

## Example

```text
input:  [[0, 30], [5, 10], [15, 20]]
output: false
```

## Approach

**Sort by start** and check each meeting begins after the previous ends.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

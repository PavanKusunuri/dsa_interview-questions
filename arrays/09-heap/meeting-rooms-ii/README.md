# Meeting Rooms II

**Difficulty:** Medium · **Source:** [LeetCode 253](https://leetcode.com/problems/meeting-rooms-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Given meeting intervals `[start, end]`, return the fewest rooms needed.

## Example

```text
input:  [[0, 30], [5, 10], [15, 20]]
output: 2
```

## Approach

In start order, reuse the room that **frees up first** if it is free; a min-heap holds end times.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

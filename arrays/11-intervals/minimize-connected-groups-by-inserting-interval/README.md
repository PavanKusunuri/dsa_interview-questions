# Minimize Connected Groups by Inserting Interval

**Difficulty:** Medium · **Source:** [LeetCode 3323](https://leetcode.com/problems/minimize-connected-groups-by-inserting-interval/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Add exactly one interval of length at most `k` so that the number of connected groups is smallest.

## Example

```text
input:  [[1, 3], [5, 6], [8, 10]], 3
output: 2
```

## Approach

Merge first; then find the **longest run of groups** whose gap from first end to last start is at most `k`.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

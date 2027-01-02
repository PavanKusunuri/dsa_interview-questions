# Design Event Manager

**Difficulty:** Medium · **Source:** [LeetCode 3885](https://leetcode.com/problems/design-event-manager/)

## Problem

Change event priorities and repeatedly take the highest.

## Example

```text
operations: ["EventManager", "poll_highest", "update_priority", "poll_highest", "poll_highest"]
arguments:  [[[[5, 7], [2, 7], [9, 4]]], [], [9, 7], [], []]
results:    [null, 2, null, 5, 9]
```

## Approach

A **max-heap with lazy deletion**: skip entries that no longer match the current priority.

## Complexity

- Time: O(log n) per call
- Space: O(n + updates)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

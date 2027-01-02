# The Number of the Smallest Unoccupied Chair

**Difficulty:** Medium · **Source:** [LeetCode 1942](https://leetcode.com/problems/the-number-of-the-smallest-unoccupied-chair/)

## Problem

Which chair does a given friend get at a party?

## Example

```text
input:  [[1, 4], [2, 3], [4, 6]], 1
output: 1
```

## Approach

Process arrivals in order with a **heap of free chairs** and a heap of leaving times.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

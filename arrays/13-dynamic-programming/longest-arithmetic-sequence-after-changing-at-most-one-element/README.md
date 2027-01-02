# Longest Arithmetic Sequence After Changing At Most One Element

**Difficulty:** Medium · **Source:** [LeetCode 3872](https://leetcode.com/problems/longest-arithmetic-sequence-after-changing-at-most-one-element/)

## Problem

Longest arithmetic subarray after replacing at most one element.

## Example

```text
input:  [9, 7, 5, 10, 1]
output: 5
```

## Approach

At each replaced index, **join or extend the runs** on both sides.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

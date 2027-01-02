# Longest Nice Subarray

**Difficulty:** Medium · **Source:** [LeetCode 2401](https://leetcode.com/problems/longest-nice-subarray/)

## Problem

Longest subarray in which no two elements share a bit.

## Example

```text
input:  [1, 3, 8, 48, 10]
output: 3
```

## Approach

**Sliding window** keeping the OR of its elements; shrink while the new value overlaps.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

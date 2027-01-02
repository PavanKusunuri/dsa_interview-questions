# Minimum Stability Factor of Array

**Difficulty:** Hard · **Source:** [LeetCode 3605](https://leetcode.com/problems/minimum-stability-factor-of-array/)

## Problem

Smallest possible longest run with a common factor after `maxC` changes.

## Example

```text
input:  [3, 5, 10], 1
output: 1
```

## Approach

Record the **earliest valid start** for each end, then binary search the length, changing greedily.

## Complexity

- Time: O(n log V log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

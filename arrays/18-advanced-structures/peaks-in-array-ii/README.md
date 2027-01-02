# Peaks in Array II

**Difficulty:** Hard · **Source:** [LeetCode 4017](https://leetcode.com/problems/peaks-in-array-ii/)

## Problem

Count subarrays containing a peak inside a range, with updates.

## Example

```text
input:  [1, 3, 2, 4], [[1, 0, 3], [2, 1, 1], [1, 0, 3]]
output: [2, 0]
```

## Approach

Subtract the subarrays lying **between consecutive peaks**; Fenwick trees hold the peaks and their gaps.

## Complexity

- Time: O((n + q) log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

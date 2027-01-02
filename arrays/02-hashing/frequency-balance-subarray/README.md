# Frequency Balance Subarray

**Difficulty:** Medium · **Source:** [LeetCode 3960](https://leetcode.com/problems/frequency-balance-subarray/)

## Problem

Longest subarray where values occur `f` or `2f` times, with both present.

## Example

```text
input:  [1, 2, 2, 1, 2, 3, 3, 3]
output: 5
```

## Approach

**Extend from every start**, keeping the count of each frequency.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Minimum Operations to Make Median of Array Equal to K

**Difficulty:** Medium · **Source:** [LeetCode 3107](https://leetcode.com/problems/minimum-operations-to-make-median-of-array-equal-to-k/)

## Problem

Fewest unit steps to make the median equal to `k`.

## Example

```text
input:  [2, 5, 6, 8, 5], 4
output: 2
```

## Approach

Sort; fix the middle element, then only values **on the wrong side of `k`** must move.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

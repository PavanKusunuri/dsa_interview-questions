# Minimum Pair Removal to Sort Array II

**Difficulty:** Hard · **Source:** [LeetCode 3510](https://leetcode.com/problems/minimum-pair-removal-to-sort-array-ii/)

## Problem

Merge the smallest adjacent pair until the array is sorted (large input).

## Example

```text
input:  [5, 2, 3, 1]
output: 2
```

## Approach

A **heap of pair sums over a linked list**, tracking how many neighbouring pairs are still out of order.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

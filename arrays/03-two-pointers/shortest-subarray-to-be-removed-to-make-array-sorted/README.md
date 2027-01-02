# Shortest Subarray to be Removed to Make Array Sorted

**Difficulty:** Medium · **Source:** [LeetCode 1574](https://leetcode.com/problems/shortest-subarray-to-be-removed-to-make-array-sorted/)

## Problem

Shortest subarray to remove so the rest is non-decreasing.

## Example

```text
input:  [1, 2, 3, 10, 4, 2, 3, 5]
output: 3
```

## Approach

Keep a sorted **prefix and suffix** and slide a second pointer to join them with the smallest gap.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

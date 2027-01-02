# Minimum Operations to Make Array Equal II

**Difficulty:** Medium · **Source:** [LeetCode 2541](https://leetcode.com/problems/minimum-operations-to-make-array-equal-ii/)

## Problem

Fewest paired `+k / -k` operations to make two arrays equal.

## Example

```text
input:  [4, 3, 1, 4], [1, 3, 7, 1], 3
output: 2
```

## Approach

Every difference must be a **multiple of `k`**, and the ups must balance the downs.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Kth Missing Positive Number

**Difficulty:** Easy · **Source:** [LeetCode 1539](https://leetcode.com/problems/kth-missing-positive-number/)

## Problem

Find the `k`-th missing positive integer.

## Example

```text
input:  [2, 3, 4, 7, 11], 5
output: 9
```

## Approach

`arr[i] - i - 1` values are missing before index `i`: **binary search** for where that reaches `k`.

## Complexity

- Time: O(log n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

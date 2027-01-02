# Longest Subsequence With Limited Sum

**Difficulty:** Easy · **Source:** [LeetCode 2389](https://leetcode.com/problems/longest-subsequence-with-limited-sum/)

## Problem

Longest subsequence whose sum fits within each query.

## Example

```text
input:  [4, 5, 2, 1], [3, 10, 21]
output: [2, 3, 4]
```

## Approach

Take the smallest values: **prefix sums of the sorted array** plus binary search.

## Complexity

- Time: O((n + m) log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

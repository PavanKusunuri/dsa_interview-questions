# Longest Increasing Subsequence

**Difficulty:** Medium · **Source:** [LeetCode 300](https://leetcode.com/problems/longest-increasing-subsequence/)

## Problem

Length of the longest strictly increasing subsequence.

## Example

```text
input:  [10, 9, 2, 5, 3, 7, 101, 18]
output: 4
```

## Approach

Keep the **smallest possible tail** for each length; binary search to place every new value.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

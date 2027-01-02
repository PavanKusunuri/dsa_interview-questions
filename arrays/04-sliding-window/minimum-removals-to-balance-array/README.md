# Minimum Removals to Balance Array

**Difficulty:** Medium · **Source:** [LeetCode 3634](https://leetcode.com/problems/minimum-removals-to-balance-array/)

## Problem

Fewest removals so the maximum is at most `k` times the minimum.

## Example

```text
input:  [2, 1, 5], 2
output: 1
```

## Approach

Sort and find the **longest valid window**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

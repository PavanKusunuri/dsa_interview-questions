# Combination Sum III

**Difficulty:** Medium · **Source:** [LeetCode 216](https://leetcode.com/problems/combination-sum-iii/)

## Problem

All sets of `k` distinct digits 1-9 that sum to `n`.

## Example

```text
input:  3, 7
output: [[1, 2, 4]]
```

## Approach

Only 2^9 subsets exist: **check every combination** of size `k`.

## Complexity

- Time: O(C(9, k) * k)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

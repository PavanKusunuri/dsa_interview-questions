# Minimum Threshold for Inversion Pairs Count

**Difficulty:** Medium · **Source:** [LeetCode 3520](https://leetcode.com/problems/minimum-threshold-for-inversion-pairs-count/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

An inversion pair has `i < j` and `0 < nums[i] - nums[j] <= x`. Return the smallest `x` giving at least `k` pairs, or `-1`.

## Example

```text
input:  [1, 2, 3, 4, 3, 2, 1], 7
output: 2
```

## Approach

**Binary search `x`**, counting pairs with a sorted list of earlier values.

## Complexity

- Time: O(n^2 log V) worst case
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

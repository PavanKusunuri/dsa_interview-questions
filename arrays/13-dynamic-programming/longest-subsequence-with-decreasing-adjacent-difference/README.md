# Longest Subsequence With Decreasing Adjacent Difference

**Difficulty:** Medium · **Source:** [LeetCode 3409](https://leetcode.com/problems/longest-subsequence-with-decreasing-adjacent-difference/)

## Problem

Longest subsequence whose neighbour differences never increase.

## Example

```text
input:  [16, 6, 3]
output: 3
```

## Approach

Per last value keep the best length with **last difference at least `d`**, and sweep `d` downward.

## Complexity

- Time: O(n V)
- Space: O(V^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

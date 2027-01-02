# Longest Non-decreasing Subarray From Two Arrays

**Difficulty:** Medium · **Source:** [LeetCode 2771](https://leetcode.com/problems/longest-non-decreasing-subarray-from-two-arrays/)

## Problem

Longest non-decreasing run when each position picks from either array.

## Example

```text
input:  [2, 3, 1], [1, 2, 1]
output: 2
```

## Approach

DP with the **best run ending in each choice**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

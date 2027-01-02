# Longest Semi-Repeating Subarray

**Difficulty:** Medium · **Source:** [LeetCode 3641](https://leetcode.com/problems/longest-semi-repeating-subarray/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the longest subarray in which at most `k` distinct values appear more than once.

## Example

```text
input:  [1, 2, 3, 1, 2, 3, 4], 2
output: 6
```

## Approach

**Sliding window**, tracking how many values currently repeat.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

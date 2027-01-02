# Largest Subarray Length K

**Difficulty:** Easy · **Source:** [LeetCode 1708](https://leetcode.com/problems/largest-subarray-length-k/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the largest (lexicographically) subarray of length `k` of an array of distinct integers.

## Example

```text
input:  [1, 4, 5, 2, 3], 3
output: [5, 2, 3]
```

## Approach

Distinct values mean the **largest first element** wins.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

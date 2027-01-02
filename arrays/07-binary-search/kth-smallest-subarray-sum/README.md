# Kth Smallest Subarray Sum

**Difficulty:** Medium · **Source:** [LeetCode 1918](https://leetcode.com/problems/kth-smallest-subarray-sum/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the `k`-th smallest subarray sum of a positive array.

## Example

```text
input:  [2, 1, 3], 4
output: 3
```

## Approach

**Binary search the sum**; a sliding window counts subarrays not exceeding it.

## Complexity

- Time: O(n log S)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

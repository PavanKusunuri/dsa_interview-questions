# Maximum Size Subarray Sum Equals k

**Difficulty:** Medium · **Source:** [LeetCode 325](https://leetcode.com/problems/maximum-size-subarray-sum-equals-k/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the length of the longest subarray summing to `k`, or `0`.

## Example

```text
input:  [1, -1, 5, -2, 3], 3
output: 4
```

## Approach

Store the **first index of each prefix sum** and look up `prefix - k`.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

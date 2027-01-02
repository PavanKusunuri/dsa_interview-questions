# K-Concatenation Maximum Sum

**Difficulty:** Medium · **Source:** [LeetCode 1191](https://leetcode.com/problems/k-concatenation-maximum-sum/)

## Problem

Largest subarray sum of the array repeated `k` times, modulo 1e9+7.

## Example

```text
input:  [1, 2], 3
output: 9
```

## Approach

Kadane over **at most two copies**; with more, add the total `k - 2` times if it is positive.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

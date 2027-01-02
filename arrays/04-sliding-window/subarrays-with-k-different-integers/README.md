# Subarrays with K Different Integers

**Difficulty:** Hard · **Source:** [LeetCode 992](https://leetcode.com/problems/subarrays-with-k-different-integers/)

## Problem

Count subarrays with exactly `k` distinct values.

## Example

```text
input:  [1, 2, 1, 2, 3], 2
output: 7
```

## Approach

Exactly `k` equals **at most `k`** minus **at most `k - 1`**, each a sliding window.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Minimum Subarrays in a Valid Split

**Difficulty:** Medium · **Source:** [LeetCode 2464](https://leetcode.com/problems/minimum-subarrays-in-a-valid-split/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Split the array into the fewest subarrays whose first and last elements have a GCD above 1, or `-1`.

## Example

```text
input:  [2, 6, 3, 4, 3]
output: 2
```

## Approach

DP keeping, for each **prime**, the best cost of starting a subarray that has it.

## Complexity

- Time: O(n sqrt V)
- Space: O(primes)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

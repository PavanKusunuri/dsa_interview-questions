# Sum of Consecutive Subarrays

**Difficulty:** Medium · **Source:** [LeetCode 3284](https://leetcode.com/problems/sum-of-consecutive-subarrays/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A subarray is consecutive if it steps by `+1` throughout or `-1` throughout. Return the sum of all consecutive subarray sums, modulo `10^9 + 7`.

## Example

```text
input:  [1, 2, 3]
output: 20
```

## Approach

Track, for the current run, **how many subarrays end here and their total**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

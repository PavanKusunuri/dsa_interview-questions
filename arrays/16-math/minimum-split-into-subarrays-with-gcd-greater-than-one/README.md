# Minimum Split Into Subarrays With GCD Greater Than One

**Difficulty:** Medium · **Source:** [LeetCode 2436](https://leetcode.com/problems/minimum-split-into-subarrays-with-gcd-greater-than-one/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Split the array into the fewest subarrays, each with a GCD greater than 1 (all values exceed 1).

## Example

```text
input:  [12, 6, 3, 14, 8]
output: 2
```

## Approach

**Greedy**: extend while the running GCD stays above 1.

## Complexity

- Time: O(n log V)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

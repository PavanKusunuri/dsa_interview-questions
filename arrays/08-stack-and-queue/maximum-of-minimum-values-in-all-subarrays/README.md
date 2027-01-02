# Maximum of Minimum Values in All Subarrays

**Difficulty:** Medium · **Source:** [LeetCode 1950](https://leetcode.com/problems/maximum-of-minimum-values-in-all-subarrays/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

For every window size `1..n`, return the largest of the window minimums.

## Example

```text
input:  [0, 1, 2, 4]
output: [4, 2, 1, 0]
```

## Approach

A **monotonic stack** gives the widest window where each element is the minimum; then fill smaller sizes from larger ones.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

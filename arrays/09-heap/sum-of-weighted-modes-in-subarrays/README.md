# Sum of Weighted Modes in Subarrays

**Difficulty:** Medium · **Source:** [LeetCode 3672](https://leetcode.com/problems/sum-of-weighted-modes-in-subarrays/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

The weight of a window is its mode (smallest on ties) times that mode's frequency. Return the sum over all windows of size `k`.

## Example

```text
input:  [1, 2, 2, 3], 3
output: 8
```

## Approach

A **max-heap with lazy deletion** keyed by frequency, then value.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

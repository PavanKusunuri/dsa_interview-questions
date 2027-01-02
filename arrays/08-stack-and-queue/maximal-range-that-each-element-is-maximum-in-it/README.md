# Maximal Range That Each Element Is Maximum in It

**Difficulty:** Medium · **Source:** [LeetCode 2832](https://leetcode.com/problems/maximal-range-that-each-element-is-maximum-in-it/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

For each element of a distinct array, return the length of the longest subarray where it is the maximum.

## Example

```text
input:  [1, 5, 4, 3, 6]
output: [1, 4, 2, 1, 5]
```

## Approach

A **monotonic stack** finds the next greater element on both sides.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

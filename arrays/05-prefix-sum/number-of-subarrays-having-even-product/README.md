# Number of Subarrays Having Even Product

**Difficulty:** Medium · **Source:** [LeetCode 2495](https://leetcode.com/problems/number-of-subarrays-having-even-product/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count subarrays whose product is even.

## Example

```text
input:  [9, 6, 7, 13]
output: 6
```

## Approach

A subarray ending at `i` qualifies if it starts at or before the **last even element**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

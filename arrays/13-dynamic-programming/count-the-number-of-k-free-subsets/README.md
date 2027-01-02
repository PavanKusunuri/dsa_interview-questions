# Count the Number of K-Free Subsets

**Difficulty:** Medium · **Source:** [LeetCode 2638](https://leetcode.com/problems/count-the-number-of-k-free-subsets/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count subsets of distinct integers in which no two elements differ by exactly `k`.

## Example

```text
input:  [5, 4, 6], 1
output: 5
```

## Approach

Values split into **chains `x, x+k, x+2k, ...`**; count independent sets on each chain and multiply.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

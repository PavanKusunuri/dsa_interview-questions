# Find the Index of Permutation

**Difficulty:** Medium · **Source:** [LeetCode 3109](https://leetcode.com/problems/find-the-index-of-permutation/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the 0-based position of a permutation of `1..n` in lexicographic order, modulo `10^9 + 7`.

## Example

```text
input:  [1, 2]
output: 0
```

## Approach

Lehmer code: at each position count the **smaller unused values** with a Fenwick tree.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

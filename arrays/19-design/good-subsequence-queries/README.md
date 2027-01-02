# Good Subsequence Queries

**Difficulty:** Hard · **Source:** [LeetCode 3901](https://leetcode.com/problems/good-subsequence-queries/)

## Problem

Count updates after which some shorter subsequence has GCD exactly `p`.

## Example

```text
input:  [4, 8, 12, 16], 2, [[0, 3], [2, 6]]
output: 1
```

## Approach

A **segment tree of GCDs** over the multiples of `p`; only when all `n` are multiples must one be dropped.

## Complexity

- Time: O((n + q) log n log V)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Smallest Almost-Matching Index Sequence

**Difficulty:** Medium · **Source:** [LeetCode 3302](https://leetcode.com/problems/find-the-lexicographically-smallest-valid-sequence/)

## Problem

Pick increasing indices of `word1` spelling `word2` with at most one letter wrong. Return the smallest index list.

## Example

```text
input:  "vbcca", "abc"
output: [0, 1, 2]
```

## Approach

Precompute how much of `word2`'s **suffix** fits after each position. Take matches greedily, and spend the one mismatch as early as the remaining suffix still fits.

## Complexity

- Time: O(n + m)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

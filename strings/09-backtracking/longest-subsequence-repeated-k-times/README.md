# Longest Subsequence Repeated K Times

**Difficulty:** Hard · **Source:** [LeetCode 2014](https://leetcode.com/problems/longest-subsequence-repeated-k-times/)

## Problem

Find the longest `seq` whose `k` copies are a subsequence of `s`; among the longest, the lexicographically largest.

## Example

```text
input:  "letsleetcode", 2
output: "let"
```

## Approach

The answer is short because `len(s) < 8k`. **BFS by length**, extending only sequences that already work, using letters that occur at least `k` times. The last one found is the answer.

## Complexity

- Time: O(n * number of candidates)
- Space: O(candidates)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

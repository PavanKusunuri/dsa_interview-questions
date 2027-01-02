# Smallest String from One End Reversal, Long Input

**Difficulty:** Hard · **Source:** [LeetCode 3735](https://leetcode.com/problems/lexicographically-smallest-string-after-reverse-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Reverse either the first `k` or the last `k` characters, once. Return the smallest result for long strings.

## Example

```text
input:  "dcab"
output: "acdb"
```

## Approach

Each candidate is **two slices** of `s` or of its reverse. With rolling hashes, binary search the common prefix of two candidates and compare the next letter.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

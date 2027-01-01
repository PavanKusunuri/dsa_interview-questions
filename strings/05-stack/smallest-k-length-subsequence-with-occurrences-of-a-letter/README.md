# Smallest Subsequence with a Required Letter

**Difficulty:** Hard · **Source:** [LeetCode 2030](https://leetcode.com/problems/smallest-k-length-subsequence-with-occurrences-of-a-letter/)

## Problem

Find the smallest subsequence of length `k` that has `letter` at least `repetition` times.

## Example

```text
input:  "leet", 3, "e", 1
output: "eet"
```

## Approach

A **monotonic stack** with two guards: pop only if enough characters remain, and enough copies of `letter` remain. Push a different letter only if room is left for the copies still needed.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

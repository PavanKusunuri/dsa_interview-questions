# Smallest Subsequence of Distinct Characters

**Difficulty:** Medium · **Source:** [LeetCode 1081](https://leetcode.com/problems/smallest-subsequence-of-distinct-characters/)

## Problem

Return the lexicographically smallest subsequence containing every distinct letter exactly once.

## Example

```text
input:  "bcabc"
output: "abc"
```

## Approach

A **monotonic stack**: pop a larger letter if it appears again later. Skip letters already on the stack.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

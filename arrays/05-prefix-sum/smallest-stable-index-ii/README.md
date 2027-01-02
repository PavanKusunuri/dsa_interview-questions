# Smallest Stable Index II

**Difficulty:** Medium · **Source:** [LeetCode 3904](https://leetcode.com/problems/smallest-stable-index-ii/)

## Problem

First index where prefix maximum minus suffix minimum is at most `k` (large input).

## Example

```text
input:  [5, 0, 1, 4], 3
output: 3
```

## Approach

Precompute **suffix minima** and keep a running prefix maximum.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

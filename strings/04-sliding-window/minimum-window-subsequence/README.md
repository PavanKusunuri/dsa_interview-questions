# Minimum Window Subsequence

**Difficulty:** Hard · **Source:** [LeetCode 727](https://leetcode.com/problems/minimum-window-subsequence/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Find the shortest substring of `s1` that contains `s2` **as a subsequence** (leftmost on ties).

## Example

```text
input:  "abcdebdde", "bde"
output: "bcde"
```

## Approach

Two pointers, forward then backward:
1. Scan forward until all of `s2` is matched; that fixes the window end.
2. Walk backward matching `s2` in reverse to find the latest possible start.
3. Resume scanning from `start + 1`.

## Complexity

- Time: O(n * m) worst case
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

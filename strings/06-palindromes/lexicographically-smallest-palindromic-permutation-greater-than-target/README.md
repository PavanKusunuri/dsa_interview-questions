# Smallest Palindromic Permutation above a Target

**Difficulty:** Hard · **Source:** [LeetCode 3734](https://leetcode.com/problems/lexicographically-smallest-palindromic-permutation-greater-than-target/)

## Problem

Find the smallest palindromic rearrangement of `s` strictly greater than `target`, or `""`.

## Example

```text
input:  "baba", "abba"
output: "baab"
```

## Approach

Only the left half is free. First try the half **equal** to `target`'s half; otherwise take the smallest half strictly greater, using the next-permutation greedy.

## Complexity

- Time: O(26 * n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

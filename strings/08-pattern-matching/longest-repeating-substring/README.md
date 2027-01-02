# Longest Substring that Occurs Twice

**Difficulty:** Medium · **Source:** [LeetCode 1062](https://leetcode.com/problems/longest-repeating-substring/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Find the length of the longest substring appearing at least twice (overlaps allowed).

## Example

```text
input:  "abcd"
output: 0
```

## Approach

If a length repeats, every shorter one does too, so **binary search** the length and check with a set.

## Complexity

- Time: O(n^2 log n) worst case
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

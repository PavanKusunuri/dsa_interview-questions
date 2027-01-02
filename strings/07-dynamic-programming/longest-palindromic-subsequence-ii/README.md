# Longest Even Palindrome without Doubled Neighbours

**Difficulty:** Medium · **Source:** [LeetCode 1682](https://leetcode.com/problems/longest-palindromic-subsequence-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Find the longest even-length palindromic subsequence in which equal letters are adjacent only at the middle.

## Example

```text
input:  "bbabab"
output: 4
```

## Approach

Interval DP that also remembers the **last outer letter used**, which the next pair must differ from.

## Complexity

- Time: O(26 * n^2)
- Space: O(26 * n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Longest Ideal Subsequence

**Difficulty:** Medium · **Source:** [LeetCode 2370](https://leetcode.com/problems/longest-ideal-subsequence/)

## Problem

Find the longest subsequence where adjacent letters differ by at most `k` in the alphabet.

## Example

```text
input:  "acfgbd", 2
output: 4
```

## Approach

`best[c]` = longest ideal subsequence ending in letter `c`. For each character, take the best among letters within distance `k` and add one.

## Complexity

- Time: O(26 * n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

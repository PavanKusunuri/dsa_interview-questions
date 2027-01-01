# Longest Uncommon Subsequence II

**Difficulty:** Medium · **Source:** [LeetCode 522](https://leetcode.com/problems/longest-uncommon-subsequence-ii/)

## Problem

Find the length of the longest string that is a subsequence of exactly one of the words, or -1.

## Example

```text
input:  ["aba", "cdc", "eae"]
output: 3
```

## Approach

If any subsequence of a word is uncommon, the whole word is too. So only whole words matter: return the longest word that is not a subsequence of any other word.

## Complexity

- Time: O(n^2 * L)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

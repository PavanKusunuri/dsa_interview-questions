# Longest Uncommon Subsequence I

**Difficulty:** Easy · **Source:** [LeetCode 521](https://leetcode.com/problems/longest-uncommon-subsequence-i/)

## Problem

Find the length of the longest subsequence of one string that is not a subsequence of the other.

## Example

```text
input:  "aba", "cdc"
output: 3
```

## Approach

If the strings differ, the longer one is itself uncommon. If equal, nothing is.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

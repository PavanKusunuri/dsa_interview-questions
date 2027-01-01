# Longest Alternating Group Subsequence I

**Difficulty:** Easy · **Source:** [LeetCode 2900](https://leetcode.com/problems/longest-unequal-adjacent-groups-subsequence-i/)

## Problem

Pick the longest subsequence of words whose binary groups alternate.

## Example

```text
input:  ["e", "a", "b"], [0, 0, 1]
output: ["e", "b"]
```

## Approach

Take the first word of every run of equal groups.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

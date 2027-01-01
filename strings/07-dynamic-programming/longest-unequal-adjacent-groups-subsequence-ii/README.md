# Longest Word Chain with Changing Groups II

**Difficulty:** Medium · **Source:** [LeetCode 2901](https://leetcode.com/problems/longest-unequal-adjacent-groups-subsequence-ii/)

## Problem

Find the longest subsequence where neighbours have different groups, equal lengths and differ in exactly one position.

## Example

```text
input:  ["bab", "dab", "cab"], [1, 2, 2]
output: ["bab", "dab"]   (other answers are also valid)
```

## Approach

Longest-chain DP with parent links, as in longest increasing subsequence.

## Complexity

- Time: O(n^2 * L)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

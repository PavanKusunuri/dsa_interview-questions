# Longest Common Subsequence Between Sorted Arrays

**Difficulty:** Medium · **Source:** [LeetCode 1940](https://leetcode.com/problems/longest-common-subsequence-between-sorted-arrays/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the longest common subsequence of several strictly increasing arrays.

## Example

```text
input:  [[1, 3, 4], [1, 4, 7, 9]]
output: [1, 4]
```

## Approach

Sorted and distinct, so it is simply the **values present in every array**.

## Complexity

- Time: O(total length)
- Space: O(total length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

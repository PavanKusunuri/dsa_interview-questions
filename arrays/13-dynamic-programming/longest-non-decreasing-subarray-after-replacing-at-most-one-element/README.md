# Longest Non-Decreasing Subarray After Replacing at Most One Element

**Difficulty:** Medium · **Source:** [LeetCode 3738](https://leetcode.com/problems/longest-non-decreasing-subarray-after-replacing-at-most-one-element/)

## Problem

Longest non-decreasing subarray after replacing at most one element.

## Example

```text
input:  [1, 2, 3, 1, 2]
output: 4
```

## Approach

Combine the **runs ending before and starting after** each replaced position.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Maximize Subarray Sum After Removing All Occurrences of One Element

**Difficulty:** Hard · **Source:** [LeetCode 3410](https://leetcode.com/problems/maximize-subarray-sum-after-removing-all-occurrences-of-one-element/)

## Problem

Best subarray sum after optionally removing every copy of one value.

## Example

```text
input:  [-3, 2, -2, -1, 3, -2, 3]
output: 7
```

## Approach

A **segment tree of subarray summaries**; zero out each negative value's positions, query, then restore.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

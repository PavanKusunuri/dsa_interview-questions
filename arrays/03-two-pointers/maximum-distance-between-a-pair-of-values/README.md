# Maximum Distance Between a Pair of Values

**Difficulty:** Medium · **Source:** [LeetCode 1855](https://leetcode.com/problems/maximum-distance-between-a-pair-of-values/)

## Problem

Largest `j - i` with `i <= j` and `nums1[i] <= nums2[j]` in non-increasing arrays.

## Example

```text
input:  [55, 30, 5, 4, 2], [100, 20, 10, 10, 5]
output: 2
```

## Approach

**Two pointers** that only move forward.

## Complexity

- Time: O(n + m)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

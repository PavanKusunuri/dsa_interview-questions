# Minimum Cost to Merge Sorted Lists

**Difficulty:** Hard · **Source:** [LeetCode 3801](https://leetcode.com/problems/minimum-cost-to-merge-sorted-lists/)

## Problem

Cheapest way to merge sorted lists, paying size plus median gap.

## Example

```text
input:  [[1, 3, 5], [2, 4], [6, 7, 8]]
output: 18
```

## Approach

**DP over subsets**; each subset's median is found by binary search across its lists.

## Complexity

- Time: O(3^n + 2^n n log^2 L)
- Space: O(2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

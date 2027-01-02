# Maximum Balanced Subsequence Sum

**Difficulty:** Hard · **Source:** [LeetCode 2926](https://leetcode.com/problems/maximum-balanced-subsequence-sum/)

## Problem

Largest sum of a subsequence whose values rise at least as fast as the indices.

## Example

```text
input:  [3, 3, 5, 6]
output: 14
```

## Approach

The condition is `nums[i] - i` non-decreasing: DP with a **Fenwick tree for prefix maximum**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

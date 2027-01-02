# Continuous Subarray Sum

**Difficulty:** Medium · **Source:** [LeetCode 523](https://leetcode.com/problems/continuous-subarray-sum/)

## Problem

Is there a subarray of length at least 2 whose sum is a multiple of `k`?

## Example

```text
input:  [23, 2, 4, 6, 7], 6
output: true
```

## Approach

Two prefixes with the **same remainder** bound such a subarray; keep the earliest index of each remainder.

## Complexity

- Time: O(n)
- Space: O(min(n, k))

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Maximum Strength of K Disjoint Subarrays

**Difficulty:** Hard · **Source:** [LeetCode 3077](https://leetcode.com/problems/maximum-strength-of-k-disjoint-subarrays/)

## Problem

Best alternating weighted sum of exactly `k` disjoint subarrays.

## Example

```text
input:  [1, 2, 3, -1, 2], 3
output: 22
```

## Approach

DP over (subarrays used, **currently inside one or not**), updating counts from high to low.

## Complexity

- Time: O(nk)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Subsequence Sum After Capping Elements

**Difficulty:** Medium · **Source:** [LeetCode 3685](https://leetcode.com/problems/subsequence-sum-after-capping-elements/)

## Problem

For each cap `x`, can some subsequence of the capped array sum to `k`?

## Example

```text
input:  [4, 3, 2, 4], 5
output: [false, false, true, true]
```

## Approach

**Bitset knapsack** of the uncapped elements as `x` grows, then try each number of capped copies.

## Complexity

- Time: O(nk / 64 + nk / x)
- Space: O(n + k / 64)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

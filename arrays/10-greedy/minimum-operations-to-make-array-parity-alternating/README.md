# Minimum Operations to Make Array Parity Alternating

**Difficulty:** Medium · **Source:** [LeetCode 3854](https://leetcode.com/problems/minimum-operations-to-make-array-parity-alternating/)

## Problem

Fewest unit changes to alternate parity, then the smallest range.

## Example

```text
input:  [-2, -3, 1, 4]
output: [2, 6]
```

## Approach

For each parity pattern the changed values move **up or down by one**: push extremes inward.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

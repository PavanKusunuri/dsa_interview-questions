# Best Positions after Moving Tokens Left

**Difficulty:** Medium · **Source:** [LeetCode 3952](https://leetcode.com/problems/maximum-total-value-of-covered-indices/)

## Problem

Each `1` is a token that may move one step left, once. Maximise the sum of `nums` at the positions that hold a token.

## Example

```text
input:  [9, 2, 6, 1], "0101"
output: 15
```

## Approach

A run of `k` tokens starting after a `0` covers any `k` of those `k + 1` positions, so drop the **smallest**. A run at index 0 cannot move usefully and covers itself.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

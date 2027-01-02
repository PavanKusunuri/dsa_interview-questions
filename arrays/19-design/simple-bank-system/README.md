# Simple Bank System

**Difficulty:** Medium · **Source:** [LeetCode 2043](https://leetcode.com/problems/simple-bank-system/)

## Problem

A bank that validates transfers, deposits and withdrawals.

## Example

```text
operations: ["Bank", "withdraw", "transfer", "deposit", "transfer", "withdraw"]
arguments:  [[[10, 100, 20, 50, 30]], [3, 10], [5, 1, 20], [5, 20], [3, 4, 15], [10, 50]]
results:    [null, true, true, true, false, false]
```

## Approach

**Check the account numbers and balance** before changing anything.

## Complexity

- Time: O(1) per call
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

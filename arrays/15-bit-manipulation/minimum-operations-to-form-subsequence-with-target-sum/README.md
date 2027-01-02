# Minimum Operations to Form Subsequence With Target Sum

**Difficulty:** Hard · **Source:** [LeetCode 2835](https://leetcode.com/problems/minimum-operations-to-form-subsequence-with-target-sum/)

## Problem

Fewest halvings of powers of two so that some of them add to `target`.

## Example

```text
input:  [1, 2, 8], 7
output: 1
```

## Approach

Fill the target **bit by bit from the lowest**, splitting a larger power only when needed and carrying leftovers up.

## Complexity

- Time: O(n + 31^2)
- Space: O(32)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Subsequences with a Unique Middle Mode II

**Difficulty:** Hard · **Source:** [LeetCode 3416](https://leetcode.com/problems/subsequences-with-a-unique-middle-mode-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count length-5 subsequences whose middle element is the unique mode, modulo `10^9 + 7` (large input).

## Example

```text
input:  [1, 1, 1, 1, 1, 1]
output: 6
```

## Approach

Count those with the middle value at least twice, then subtract the ties, keeping **running sums over value frequencies** on both sides.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Strings Reachable by Flipping Blocks

**Difficulty:** Medium · **Source:** [LeetCode 2450](https://leetcode.com/problems/number-of-distinct-binary-strings-after-applying-operations/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

You may flip any block of `k` consecutive bits, any number of times. Count the reachable strings modulo 1e9+7.

## Example

```text
input:  "1001", 3
output: 4
```

## Approach

The `n - k + 1` block flips are **independent**: each subset gives a different string.

## Complexity

- Time: O(log n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

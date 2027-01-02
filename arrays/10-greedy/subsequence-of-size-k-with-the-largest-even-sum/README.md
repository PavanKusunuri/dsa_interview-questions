# Subsequence of Size K With the Largest Even Sum

**Difficulty:** Medium · **Source:** [LeetCode 2098](https://leetcode.com/problems/subsequence-of-size-k-with-the-largest-even-sum/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the largest even sum of a subsequence of length `k`, or `-1`.

## Example

```text
input:  [4, 1, 5, 3, 1], 3
output: 12
```

## Approach

Take the `k` largest; if odd, **swap one parity**: the cheaper of the two possible exchanges.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

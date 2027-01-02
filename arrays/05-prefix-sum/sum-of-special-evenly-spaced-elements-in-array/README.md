# Sum Of Special Evenly-Spaced Elements In Array

**Difficulty:** Hard · **Source:** [LeetCode 1714](https://leetcode.com/problems/sum-of-special-evenly-spaced-elements-in-array/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

For each query `[x, y]`, sum `nums[x], nums[x + y], nums[x + 2y], ...` modulo `10^9 + 7`.

## Example

```text
input:  [0, 1, 2, 3, 4, 5, 6, 7], [[0, 3], [5, 1], [4, 2]]
output: [9, 18, 10]
```

## Approach

**Square-root split**: precompute suffix sums for small steps; walk directly for large ones.

## Complexity

- Time: O((n + q) sqrt n)
- Space: O(n sqrt n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

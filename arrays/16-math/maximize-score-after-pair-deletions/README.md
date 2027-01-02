# Maximize Score After Pair Deletions

**Difficulty:** Medium · **Source:** [LeetCode 3496](https://leetcode.com/problems/maximize-score-after-pair-deletions/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

While more than two elements remain, delete the first two, the last two, or the first and last, and score their sum. Return the best score.

## Example

```text
input:  [2, 4, 1]
output: 6
```

## Approach

You keep one element (odd length) or **one adjacent pair** (even length): keep the smallest.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

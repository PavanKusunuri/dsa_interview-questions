# Make the Prefix Sum Non-negative

**Difficulty:** Medium · **Source:** [LeetCode 2599](https://leetcode.com/problems/make-the-prefix-sum-non-negative/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

One operation moves any element to the end. Return the fewest operations so every prefix sum is non-negative.

## Example

```text
input:  [2, 3, -5, 4]
output: 0
```

## Approach

When the prefix goes negative, **move away the most negative value seen**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

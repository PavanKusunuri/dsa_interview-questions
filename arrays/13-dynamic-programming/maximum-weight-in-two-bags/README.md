# Maximum Weight in Two Bags

**Difficulty:** Medium · **Source:** [LeetCode 3647](https://leetcode.com/problems/maximum-weight-in-two-bags/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Put items into two bags of capacities `w1` and `w2`, each item in at most one. Return the most total weight.

## Example

```text
input:  [1, 4, 3, 2], 5, 4
output: 9
```

## Approach

For each first-bag total keep a **bit set of second-bag totals** that can be reached with it.

## Complexity

- Time: O(n * w1 * w2 / 64)
- Space: O(w1 * w2 / 64)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

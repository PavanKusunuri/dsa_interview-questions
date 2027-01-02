# Minimum Relative Loss After Buying Chocolates

**Difficulty:** Hard · **Source:** [LeetCode 2819](https://leetcode.com/problems/minimum-relative-loss-after-buying-chocolates/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Bob picks `m` chocolates for a query `[k, m]`: up to price `k` he pays fully, above it he pays `k` and Alice the rest. Minimise (Bob's total) minus (Alice's total).

## Example

```text
input:  [1, 9, 22, 10, 19], [[18, 4], [5, 2]]
output: [34, -21]
```

## Approach

A chocolate costs `p` if `p <= k` else `2k - p`, so take some **cheapest and some dearest**; binary search the split, which is convex.

## Complexity

- Time: O((n + q) log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

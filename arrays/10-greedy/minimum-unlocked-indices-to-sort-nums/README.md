# Minimum Unlocked Indices to Sort Nums

**Difficulty:** Medium · **Source:** [LeetCode 3431](https://leetcode.com/problems/minimum-unlocked-indices-to-sort-nums/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

`nums` holds 1, 2 and 3. Adjacent elements swap only if the left one is exactly 1 larger and the index is unlocked. Return the fewest indices to unlock so it can be sorted, or `-1`.

## Example

```text
input:  [1, 2, 1, 2, 3, 2], [1, 0, 1, 1, 0, 1]
output: 0
```

## Approach

A `3` can never pass a `1`. Otherwise every 2 must cross to after the last 1 and every 3 after the last 2, so **those two stretches** must be open.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

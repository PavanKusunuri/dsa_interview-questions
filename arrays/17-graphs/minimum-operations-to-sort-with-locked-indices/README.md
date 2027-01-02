# Minimum Operations to Sort With Locked Indices

**Difficulty:** Medium · **Source:** [LeetCode 4099](https://leetcode.com/problems/minimum-operations-to-sort-with-locked-indices/)

## Problem

Fewest swaps and unlocks needed to sort a partly locked permutation.

## Example

```text
input:  [2, 1, 3, 4], [0, 1, 0, 1], 1
output: 2
```

## Approach

Every boundary that must be crossed needs **both neighbours unlocked**; swaps equal the inversions.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Maximum Value of an Ordered Triplet I

**Difficulty:** Easy · **Source:** [LeetCode 2873](https://leetcode.com/problems/maximum-value-of-an-ordered-triplet-i/)

## Problem

Largest `(a[i] - a[j]) * a[k]` over `i < j < k`, for a small array.

## Example

```text
input:  [12, 6, 1, 2, 7]
output: 77
```

## Approach

**Try all triples**, never going below zero.

## Complexity

- Time: O(n^3)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

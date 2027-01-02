# Maximize Alternating Sum Using Swaps

**Difficulty:** Hard · **Source:** [LeetCode 3695](https://leetcode.com/problems/maximize-alternating-sum-using-swaps/)

## Problem

Largest alternating sum when swappable positions can be permuted.

## Example

```text
input:  [1, 2, 3], [[0, 2], [1, 2]]
output: 4
```

## Approach

In each **swap component** give its largest values to its even positions.

## Complexity

- Time: O(n log n + s α)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

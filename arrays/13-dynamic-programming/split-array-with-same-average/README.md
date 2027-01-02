# Split Array With Same Average

**Difficulty:** Hard · **Source:** [LeetCode 805](https://leetcode.com/problems/split-array-with-same-average/)

## Problem

Can the array be split into two non-empty parts with equal averages?

## Example

```text
input:  [1, 2, 3, 4, 5, 6, 7, 8]
output: true
```

## Approach

A part of size `s` must sum to `total * s / n`. Track **which sums are reachable for each size**.

## Complexity

- Time: O(n^2 * sum)
- Space: O(n * sum)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

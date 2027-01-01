# K-Constraint Substrings II

**Difficulty:** Hard · **Source:** [LeetCode 3261](https://leetcode.com/problems/count-substrings-that-satisfy-k-constraint-ii/)

## Problem

Answer the same count inside each query range.

## Example

```text
input:  "0001111", 2, [[0, 6]]
output: [26]
```

## Approach

For each right end store the smallest valid left. These never decrease, so in a query the first ends are limited by `l` (a triangle number) and the rest use **prefix sums**; binary search for the switch.

## Complexity

- Time: O(n + q log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

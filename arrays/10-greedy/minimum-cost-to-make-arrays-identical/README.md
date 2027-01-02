# Minimum Cost to Make Arrays Identical

**Difficulty:** Medium · **Source:** [LeetCode 3424](https://leetcode.com/problems/minimum-cost-to-make-arrays-identical/)

## Problem

Cheapest way to turn one array into another, optionally paying to reorder it.

## Example

```text
input:  [-7, 9, 5], [7, -2, -5], 2
output: 13
```

## Approach

Either **keep the order**, or pay `k` once and match both arrays sorted.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

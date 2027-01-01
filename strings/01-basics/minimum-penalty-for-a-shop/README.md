# Best Closing Time for a Shop

**Difficulty:** Medium · **Source:** [LeetCode 2483](https://leetcode.com/problems/minimum-penalty-for-a-shop/)

## Problem

Penalty is 1 for each open hour without a customer and each closed hour with one. Find the earliest best closing hour.

## Example

```text
input:  "YYNY"
output: 2
```

## Approach

Track the penalty **change** while moving the closing time right: `Y` lowers it, `N` raises it.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

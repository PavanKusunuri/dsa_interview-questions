# Minimum Moves to Balance Circular Array

**Difficulty:** Medium · **Source:** [LeetCode 3776](https://leetcode.com/problems/minimum-moves-to-balance-circular-array/)

## Problem

Fewest unit transfers around a circle to clear the one negative balance.

## Example

```text
input:  [5, 1, -4]
output: 4
```

## Approach

**Pull from the nearest neighbours first**, ring by ring.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

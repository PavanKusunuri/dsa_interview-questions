#  Minimum Discards to Balance Inventory

**Difficulty:** Medium · **Source:** [LeetCode 3679](https://leetcode.com/problems/minimum-discards-to-balance-inventory/)

## Problem

Discards needed so every window holds at most `m` of each type.

## Example

```text
input:  [1, 2, 1, 3, 1], 4, 2
output: 0
```

## Approach

**Keep greedily**, sliding a count of the kept items in the window.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

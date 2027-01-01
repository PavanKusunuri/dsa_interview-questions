# Count Stepping Numbers in a Range

**Difficulty:** Hard · **Source:** [LeetCode 2801](https://leetcode.com/problems/count-stepping-numbers-in-range/)

## Problem

A stepping number has adjacent digits that differ by exactly 1. Count those in `[low, high]`, modulo 1e9+7.

## Example

```text
input:  "1", "11"
output: 10
```

## Approach

**Digit DP** on `(position, previous digit, still tight, started)`. Count up to `high`, subtract up to `low`, and add `low` back if it qualifies.

## Complexity

- Time: O(len * 10 * 10)
- Space: O(len * 10)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

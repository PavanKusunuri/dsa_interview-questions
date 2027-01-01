# Jewels and Stones

**Difficulty:** Easy · **Source:** [LeetCode 771](https://leetcode.com/problems/jewels-and-stones/)

## Problem

Count how many characters of `stones` appear in `jewels` (case matters).

## Example

```text
input:  "aA", "aAAbbbb"
output: 3
```

## Approach

Put the jewels in a set for O(1) membership tests.

## Complexity

- Time: O(n + m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

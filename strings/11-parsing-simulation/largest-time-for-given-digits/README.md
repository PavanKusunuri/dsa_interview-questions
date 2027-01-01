# Largest Time for Given Digits

**Difficulty:** Medium · **Source:** [LeetCode 949](https://leetcode.com/problems/largest-time-for-given-digits/)

## Problem

Arrange four digits into the latest valid `HH:MM`, or return `""`.

## Example

```text
input:  [1, 2, 3, 4]
output: "23:41"
```

## Approach

Only 24 permutations exist. Check each and keep the largest valid one.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

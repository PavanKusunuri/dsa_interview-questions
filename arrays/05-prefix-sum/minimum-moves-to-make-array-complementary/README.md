# Minimum Moves to Make Array Complementary

**Difficulty:** Medium · **Source:** [LeetCode 1674](https://leetcode.com/problems/minimum-moves-to-make-array-complementary/)

## Problem

Fewest replacements so all mirrored pairs share one sum.

## Example

```text
input:  [1, 2, 4, 3], 4
output: 1
```

## Approach

Each pair costs 2, 1 or 0 moves over **ranges of target sums**: accumulate those ranges in a difference array.

## Complexity

- Time: O(n + limit)
- Space: O(limit)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

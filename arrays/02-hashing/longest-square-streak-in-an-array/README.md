# Longest Square Streak in an Array

**Difficulty:** Medium · **Source:** [LeetCode 2501](https://leetcode.com/problems/longest-square-streak-in-an-array/)

## Problem

Longest chain in which each value is the square of the previous one.

## Example

```text
input:  [4, 3, 6, 16, 8, 2]
output: 3
```

## Approach

From every value, **keep squaring** while the result exists.

## Complexity

- Time: O(n log log max)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# 4Sum

**Difficulty:** Medium · **Source:** [LeetCode 18](https://leetcode.com/problems/4sum/)

## Problem

All distinct quadruplets summing to `target`.

## Example

```text
input:  [1, 0, -1, 0, -2, 2], 0
output: [[-2, -1, 1, 2], [-2, 0, 0, 2], [-1, 0, 0, 1]]
```

## Approach

Sort, fix two numbers, then **two pointers** for the other two, skipping duplicates.

## Complexity

- Time: O(n^3)
- Space: O(1) besides sorting and output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

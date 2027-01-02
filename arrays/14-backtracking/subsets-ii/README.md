# Subsets II

**Difficulty:** Medium · **Source:** [LeetCode 90](https://leetcode.com/problems/subsets-ii/)

## Problem

All distinct subsets of numbers that may repeat.

## Example

```text
input:  [1, 2, 2]
output: [[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]
```

## Approach

Sort; when a value repeats, extend **only the subsets created in the previous step**.

## Complexity

- Time: O(n * 2^n)
- Space: O(n * 2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

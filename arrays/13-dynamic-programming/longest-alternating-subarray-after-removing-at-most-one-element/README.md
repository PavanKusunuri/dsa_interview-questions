# Longest Alternating Subarray After Removing At Most One Element

**Difficulty:** Hard · **Source:** [LeetCode 3830](https://leetcode.com/problems/longest-alternating-subarray-after-removing-at-most-one-element/)

## Problem

Longest zigzag subarray after removing at most one element.

## Example

```text
input:  [2, 1, 3, 2]
output: 4
```

## Approach

DP on the **last direction**, with and without the removal used.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

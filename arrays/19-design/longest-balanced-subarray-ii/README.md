# Longest Balanced Subarray II

**Difficulty:** Hard · **Source:** [LeetCode 3721](https://leetcode.com/problems/longest-balanced-subarray-ii/)

## Problem

Longest subarray with as many distinct evens as distinct odds (large input).

## Example

```text
input:  [2, 5, 4, 3]
output: 4
```

## Approach

Sweep the right end with a **segment tree over left ends** (range add, leftmost zero).

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Longest Alternating Subarray

**Difficulty:** Easy · **Source:** [LeetCode 2765](https://leetcode.com/problems/longest-alternating-subarray/)

## Problem

Longest subarray that alternates up by one and down by one.

## Example

```text
input:  [2, 3, 4, 3, 4]
output: 4
```

## Approach

**Extend from each start** while the values follow the two-value pattern.

## Complexity

- Time: O(n^2)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

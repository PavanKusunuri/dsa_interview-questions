# Minimum Index Sum of Two Lists

**Difficulty:** Easy · **Source:** [LeetCode 599](https://leetcode.com/problems/minimum-index-sum-of-two-lists/)

## Problem

Find the common strings whose index sum across the two lists is smallest.

## Example

```text
input:  ["happy", "sad", "good"], ["sad", "happy", "good"]
output: ["sad", "happy"]
```

## Approach

Map list one to indices, scan list two, and track the best sum with all ties.

## Complexity

- Time: O(n + m)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

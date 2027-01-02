# Longest Subarray of 1's After Deleting One Element

**Difficulty:** Medium · **Source:** [LeetCode 1493](https://leetcode.com/problems/longest-subarray-of-1s-after-deleting-one-element/)

## Problem

Longest run of ones after deleting exactly one element.

## Example

```text
input:  [1, 1, 0, 1]
output: 3
```

## Approach

Keep a window with **at most one zero**; its length minus one is the answer.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

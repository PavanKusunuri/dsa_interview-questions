# Maximize Win From Two Segments

**Difficulty:** Medium · **Source:** [LeetCode 2555](https://leetcode.com/problems/maximize-win-from-two-segments/)

## Problem

Most prizes covered by two segments of length `k`.

## Example

```text
input:  [1, 1, 2, 2, 3, 3, 5], 2
output: 7
```

## Approach

**Sliding window** for the second segment, plus the best first segment ending before it.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
